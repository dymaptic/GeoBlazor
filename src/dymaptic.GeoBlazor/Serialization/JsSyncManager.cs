using ProtoBuf.Meta;
using System.Collections.Concurrent;
using System.Collections.Immutable;
using System.Runtime.CompilerServices;


namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Manages JavaScript synchronization for protobuf serialization of map components.
/// </summary>
public static class JsSyncManager
{
    /// <summary>
    ///     Dictionary of serializable methods keyed by type name.
    /// </summary>
    /// <remarks>
    ///     Prefer registering through <c>AddGeoBlazor</c>. Assigning this property directly is not synchronized with
    ///     a concurrent <see cref="Initialize" /> call or with another host's registration.
    /// </remarks>
    public static Dictionary<string, SerializableMethodRecord[]> SerializableMethods { get; set; } = [];

    /// <summary>
    ///     Dictionary mapping component types to their protobuf serialization record types.
    /// </summary>
    /// <remarks>
    ///     Prefer registering through <c>AddGeoBlazor</c>. Assigning this property directly is not synchronized with
    ///     a concurrent <see cref="Initialize" /> call or with another host's registration.
    /// </remarks>
    public static Dictionary<Type, Type> ProtoContractTypes { get; set; } = [];

    /// <summary>
    ///     Dictionary mapping component types to their protobuf collection serialization record types.
    /// </summary>
    /// <remarks>
    ///     Prefer registering through <c>AddGeoBlazor</c>. Assigning this property directly is not synchronized with
    ///     a concurrent <see cref="Initialize" /> call or with another host's registration.
    /// </remarks>
    public static Dictionary<Type, Type> ProtoCollectionTypes { get; set; } = [];

    /// <summary>
    ///     The value <see cref="DefaultMaxPayloadSize" /> starts at, 64 MB, before any host configuration or
    ///     assignment.
    /// </summary>
    internal const long ShippedDefaultMaxPayloadSize = 64 * 1024 * 1024;

    /// <summary>
    ///     The largest serialized return, in UTF-8 bytes as sent, that WebAssembly and Hybrid receive as text in
    ///     the method call itself. A larger return arrives as a stream instead.
    /// </summary>
    /// <remarks>
    ///     Measured in a Release WebAssembly build: a streamed return costs a fixed ~5 ms per call for the stream
    ///     reference, its read, and its disposal, against ~0.1 ms for the text. From ~100 KB upward both paths are
    ///     dominated by deserialization and measure at parity, so speed does not set this value. It is 1 MB to keep
    ///     very large payloads on the stream, whose reader checks the payload size before .NET allocates it.
    /// </remarks>
    internal const long TextReturnThreshold = 1024 * 1024;

    /// <summary>
    ///     The value <see cref="ServerTextReturnThreshold" /> starts at, 16 KB, before any host configuration.
    /// </summary>
    /// <remarks>
    ///     SignalR's <c>MaximumReceiveMessageSize</c> is a server-side hub option that the browser is never told,
    ///     and this library does not reference SignalR to read it, so the default is conservative: half the 32 KB
    ///     default limit, which leaves room for Blazor's message envelope.
    /// </remarks>
    internal const long ShippedServerTextReturnThreshold = 16 * 1024;

    /// <summary>
    ///     Blazor Server only: the largest serialized return, in UTF-8 bytes as sent, that arrives as text in the
    ///     method call itself. A larger return streams, so a payload of any size still works without raising
    ///     SignalR's <c>MaximumReceiveMessageSize</c>. Zero streams every return. WebAssembly and Hybrid ignore it
    ///     and use <see cref="TextReturnThreshold" />.
    /// </summary>
    /// <remarks>
    ///     Hosts set <c>GeoBlazor:ServerTextReturnThreshold</c> in configuration, which
    ///     <c>DependencyExtension.AddGeoBlazor</c> copies here during registration, as it does
    ///     <see cref="DefaultMaxPayloadSize" />. It is a process-wide number, like that ceiling, because the
    ///     SignalR limit it tracks is configured once per host rather than per circuit. An app that lowered the limit
    ///     below the default sets this under its limit, or to zero. A negative value is rejected.
    /// </remarks>
    internal static long ServerTextReturnThreshold
    {
        get => Volatile.Read(ref _serverTextReturnThreshold);
        set
        {
            ArgumentOutOfRangeException.ThrowIfNegative(value);
            Volatile.Write(ref _serverTextReturnThreshold, value);
        }
    }

    /// <summary>
    ///     The largest JavaScript data stream payload, in bytes, that GeoBlazor will read when the call does not
    ///     name its own limit. Hosts can also set <c>GeoBlazor:MaxPayloadSize</c> in configuration, which
    ///     <c>DependencyExtension.AddGeoBlazor</c> copies here during registration.
    /// </summary>
    /// <remarks>
    ///     The shipped default is 64 MB. It replaced an implicit 1 GB default that let a single response allocate
    ///     a payload-sized array in the large object heap. Operations that genuinely need more raise this value
    ///     process-wide, or pass their own <c>maxAllowedSize</c> — the per-call override that
    ///     <c>View.QueryResultsMaxSizeLimit</c> and <c>LogicComponent.QueryResultsMaxSizeLimit</c> seed from this
    ///     default. A value that is not positive is rejected, because it would make every stream fail to open.
    /// </remarks>
    public static long DefaultMaxPayloadSize
    {
        get => Volatile.Read(ref _defaultMaxPayloadSize);
        set
        {
            ArgumentOutOfRangeException.ThrowIfNegativeOrZero(value);
            Volatile.Write(ref _defaultMaxPayloadSize, value);
        }
    }

    /// <summary>
    ///     Builds the message for a payload that exceeds the configured ceiling, naming the three settings a
    ///     caller can raise. The read-time and open-time checks share it, so a payload above the ceiling reports
    ///     the same remedies whichever check catches it.
    /// </summary>
    internal static string PayloadSizeLimitMessage(long payloadLength, long maxAllowedSize)
    {
        return $"The JavaScript data stream of {payloadLength} bytes exceeds the maximum payload "
            + $"size of {maxAllowedSize} bytes. Raise GeoBlazor:MaxPayloadSize in configuration, "
            + $"{nameof(JsSyncManager)}.{nameof(DefaultMaxPayloadSize)} in code, or the "
            + "calling component's QueryResultsMaxSizeLimit to accept a payload this large.";
    }

    /// <summary>
    ///     Initializes the JsSyncManager by registering protobuf types and compiling the runtime model.
    /// </summary>
    /// <remarks>
    ///     Safe to call concurrently or repeatedly: each protobuf type is registered once, and initialization
    ///     runs under one lock. Parallel host startups share the process-wide <see cref="RuntimeTypeModel" />,
    ///     and concurrent <c>Add</c> calls there throw "Duplicate type".
    /// </remarks>
    public static void Initialize()
    {
        lock (initializationLock)
        {
            InitializeCore();
        }
    }

    /// <summary>
    ///     Replaces the generated serialization maps and initializes the runtime model in one locked step, so a
    ///     parallel host startup cannot observe one map from a new registration beside another from an old one.
    /// </summary>
    internal static void SetSerializationData(Dictionary<string, SerializableMethodRecord[]> serializableMethods,
        Dictionary<Type, Type> protoContractTypes, Dictionary<Type, Type> protoCollectionTypes)
    {
        lock (initializationLock)
        {
            SerializableMethods = serializableMethods;
            ProtoContractTypes = protoContractTypes;
            ProtoCollectionTypes = protoCollectionTypes;
            InitializeCore();
        }
    }

    private static void InitializeCore()
    {
        bool addedType = false;

        foreach (Type protoType in ProtoContractTypes.Values)
        {
            if (registeredProtoTypes.Contains(protoType))
            {
                continue;
            }

            RuntimeTypeModel.Default.Add(protoType, true);
            runtimeModelCompiled = false;
            registeredProtoTypes.Add(protoType);
            addedType = true;
        }

        if (addedType || !runtimeModelCompiled)
        {
            RuntimeTypeModel.Default.CompileInPlace();
            runtimeModelCompiled = true;
        }

        // rebuild the concurrent cache from scratch so it holds exactly the generated records
        Volatile.Write(ref _serializableMethods,
            new ConcurrentDictionary<string, ImmutableArray<SerializableMethodRecord>>(
                SerializableMethods.ToDictionary(g => g.Key, g => g.Value.ToImmutableArray())));
    }

    /// <summary>
    ///     Wrapper method to invoke a void JS function.
    /// </summary>
    /// <param name="js">
    ///     The <IJSObjectReference /> to invoke the method on.
    /// </param>
    /// <param name="method">
    ///     The name of the JS function to call.
    /// </param>
    /// <param name="className">
    ///     The name of the calling class.
    /// </param>
    /// <param name="cancellationToken">
    ///     A CancellationToken to cancel an asynchronous operation.
    /// </param>
    /// <param name="parameters">
    ///     The collection of parameters to pass to the JS call.
    /// </param>
    public static async Task InvokeVoidJsMethod(this IJSObjectReference js,
        [CallerMemberName] string method = "", string className = "",
        CancellationToken cancellationToken = default, params object?[] parameters)
    {
        SerializableMethodRecord methodRecord = GetMethodRecord<object?>(method, className, true, parameters);
        await using AbortManagerScope abortManagerScope = new();
        List<object?> parameterList = await GenerateSerializedParameters(methodRecord, parameters, js, abortManagerScope);

        await js.InvokeVoidAsync("invokeVoidSerializedMethod", cancellationToken,
            [methodRecord.MethodName, BlazorEnvironment.IsServer, .. parameterList]);
    }

    /// <summary>
    ///     Wrapper method to invoke a JS function that returns a value.
    /// </summary>
    /// <param name="js">
    ///     The <IJSObjectReference /> to invoke the method on.
    /// </param>
    /// <param name="method">
    ///     The name of the JS function to call.
    /// </param>
    /// <param name="className">
    ///     The name of the calling class.
    /// </param>
    /// <param name="maxAllowedSize">
    ///     The maximum size of the returned data. When null, <see cref="DefaultMaxPayloadSize" /> applies.
    /// </param>
    /// <param name="cancellationToken">
    ///     A CancellationToken to cancel an asynchronous operation.
    /// </param>
    /// <param name="parameters">
    ///     The collection of parameters to pass to the JS call.
    /// </param>
    public static async Task<T> InvokeJsMethod<T>(this IJSObjectReference js,
        [CallerMemberName] string method = "", string className = "", long? maxAllowedSize = null,
        CancellationToken cancellationToken = default,
        params object?[] parameters)
    {
        maxAllowedSize ??= DefaultMaxPayloadSize;
        SerializableMethodRecord methodRecord = GetMethodRecord<T>(method, className, false, parameters);

        await using AbortManagerScope abortManagerScope = new();
        List<object?> parameterList = await GenerateSerializedParameters(methodRecord, parameters, js, abortManagerScope);
        Type? returnType = methodRecord.ReturnValue?.Type;
        bool returnTypeIsProtobuf = TryResolveProtobufReturn(returnType, methodRecord.ReturnValue,
            out string? protoReturnTypeName);

        // Every path serializes in JavaScript with generateSerializableJson and deserializes with GeoBlazor's
        // options. A raw InvokeAsync<T> must not come back: it deserializes with Blazor's default options and skips
        // generateSerializableJson, which lost GeoBlazor's converters (enum strings such as PrintFormat, union
        // interfaces such as geometry, typed payloads such as RequestResponse.Data) in WebAssembly.
        bool isServer = BlazorEnvironment.IsServer;
        long textThreshold = GetTextReturnThreshold(maxAllowedSize.Value, isServer);

        if (SelectReturnTransport(returnTypeIsProtobuf, returnType, textThreshold) == ReturnTransport.Text)
        {
            SerializedReturn? serializedReturn = await js.InvokeAsync<SerializedReturn?>(
                "invokeSerializedMethodForText", cancellationToken,
                [methodRecord.MethodName, isServer, textThreshold, .. parameterList]);

            return (await ReadSerializedReturn<T>(serializedReturn, js, maxAllowedSize.Value, cancellationToken))!;
        }

        IJSStreamReference? streamRef = await ReadStreamedReturn(js, methodRecord, returnTypeIsProtobuf,
            protoReturnTypeName, textThreshold, parameterList, cancellationToken);

        if (streamRef is null)
        {
            return default!;
        }

        if (returnTypeIsProtobuf)
        {
            if (methodRecord.ReturnValue?.SingleType is not null)
            {
                Type elementType = methodRecord.ReturnValue.SingleType;
                IProtobufSerializable[]? collectionResult = await streamRef
                    .ReadJsStreamReferenceAsProtobufCollection(elementType,
                        maxAllowedSize, cancellationToken);

                if (collectionResult is null)
                {
                    return default!;
                }

                // TryResolveProtobufReturn refuses a container neither shape satisfies, so this
                // cannot fail for a return the routing decision claimed.
                if (!TryBuildCollectionContainer(returnType!, elementType, collectionResult,
                        out object? container))
                {
                    return default!;
                }

                return (T)container!;
            }

            IProtobufSerializable? result = await streamRef.ReadJsStreamReferenceAsProtobuf(returnType!,
                maxAllowedSize, cancellationToken);

            return result is null ? default! : (T)result;
        }

        if (returnType?.IsAssignableTo(typeof(Stream)) == true)
        {
            // the calling code actually wants to handle the stream, so we will just unwrap and pass it back
            Stream? result = await streamRef.ReadJsStreamReferenceAsStream(maxAllowedSize, cancellationToken);

            if (result is null)
            {
                return default!;
            }

            // double-cast to force to generic
            return (T)(object)result;
        }

        // read and deserialize the stream
        return (await streamRef.ReadJsStreamReferenceAsJSON<T>(maxAllowedSize, cancellationToken))!;
    }

    /// <summary>
    ///     Resolves the protobuf serialization record for a method return and reports whether the return
    ///     takes the binary path at all. A collection return is keyed by its element type in
    ///     <see cref="ProtoCollectionTypes" />; its container type (<c>T[]</c>, <c>List&lt;T&gt;</c>) is never a key in
    ///     <see cref="ProtoContractTypes" />, so asking that dictionary about the container reported every
    ///     collection as non-protobuf and sent it to the streamed-JSON fallback. A collection return is only
    ///     claimed when its container is one the read path can build (see
    ///     <see cref="ResolveCollectionContainerType" />).
    /// </summary>
    internal static bool TryResolveProtobufReturn(Type? returnType, SerializableParameterRecord? returnValue,
        out string? protoReturnTypeName)
    {
        protoReturnTypeName = null;

        if (returnType is null)
        {
            return false;
        }

        Type? protoReturnType;

        if (returnValue?.SingleType is not null)
        {
            if (!ProtoCollectionTypes.TryGetValue(returnValue.SingleType, out protoReturnType)
                || (ResolveCollectionContainerType(returnType, returnValue.SingleType) is null))
            {
                return false;
            }
        }
        else if (!ProtoContractTypes.TryGetValue(returnType, out protoReturnType))
        {
            return false;
        }

        protoReturnTypeName = protoReturnType.Name.Replace("SerializationRecord", "");

        return true;
    }

    /// <summary>
    ///     The largest serialized event payload, in UTF-8 bytes as sent, that arrives in the handler call itself.
    ///     Zero streams every event.
    /// </summary>
    /// <remarks>
    ///     Server only. A streamed event cost about 2.3 to 3.3 ms per event there against 0.7 to 1.0 ms for the
    ///     text, and pointer and drag events repeat, so the saving lands on the events an app sees most. Outside
    ///     Server the measurement found no gain, and the zero here keeps the stream those hosts already used.
    ///     A host that configured <see cref="ServerTextReturnThreshold" /> to zero streams every event, exactly as
    ///     it streams every return and every object parameter.
    /// </remarks>
    internal static long EventTextThreshold
    {
        get
        {
            return BlazorEnvironment.IsServer
                ? GetEventTextThreshold(true, ServerTextReturnThreshold)
                : GetEventTextThreshold(false, ServerTextReturnThreshold);
        }
    }

    /// <summary>
    ///     The mode-independent form of <see cref="EventTextThreshold" />, so the rule can be pinned without
    ///     changing the process-wide hosting mode.
    /// </summary>
    /// <param name="isServer">Whether the host is Blazor Server.</param>
    /// <param name="serverTextReturnThreshold">
    ///     The configured Server threshold, in bytes. Zero streams every event.
    /// </param>
    internal static long GetEventTextThreshold(bool isServer, long serverTextReturnThreshold)
    {
        if (!isServer || (serverTextReturnThreshold <= 0))
        {
            return 0;
        }

        return Math.Min(serverTextReturnThreshold, DefaultMaxPayloadSize);
    }

    /// <summary>
    ///     Whether one serialized object parameter, <paramref name="byteLength" /> bytes long, has to cross to
    ///     JavaScript as a <see cref="DotNetStreamReference" /> instead of in the call itself.
    /// </summary>
    /// <remarks>
    ///     Blazor Server only: WebAssembly and Hybrid send every parameter in the call, as they always have.
    ///     Server reuses <see cref="ServerTextReturnThreshold" />, so one configured number describes both
    ///     directions and a host that set it to zero streams every object parameter, exactly as it streams every
    ///     return. Outbound messages are not subject to SignalR's <c>MaximumReceiveMessageSize</c>, which bounds
    ///     what the server receives, so the reuse is a conservative choice rather than a hard cap; a separate,
    ///     larger outbound threshold can follow from a measurement.
    /// </remarks>
    internal static bool ParameterShouldStream(long byteLength)
    {
        return ShouldStreamParameter(byteLength, BlazorEnvironment.IsServer, ServerTextReturnThreshold);
    }

    /// <summary>
    ///     The mode-independent form of <see cref="ParameterShouldStream" />, so the size rule can be pinned
    ///     without changing the process-wide hosting mode.
    /// </summary>
    /// <param name="byteLength">The serialized parameter's size in bytes.</param>
    /// <param name="isServer">Whether the host is Blazor Server.</param>
    /// <param name="threshold">
    ///     The largest parameter, in bytes, that Server sends in the call itself. Zero streams every parameter.
    /// </param>
    internal static bool ShouldStreamParameter(long byteLength, bool isServer, long threshold)
    {
        return isServer && ((threshold <= 0) || (byteLength > threshold));
    }

    /// <summary>
    ///     Chooses how a method return crosses from JavaScript. Protobuf returns and returns the caller reads as a
    ///     <see cref="Stream" /> keep their binary stream. Every JSON return takes the text path, which JavaScript
    ///     turns into a stream on its own once the payload is over the threshold for the hosting mode (see
    ///     <see cref="GetTextReturnThreshold" />). A threshold of zero, which a Server host configures to stream
    ///     every return, takes the stream path directly, exactly as every return did before the text path existed.
    /// </summary>
    internal static ReturnTransport SelectReturnTransport(bool returnTypeIsProtobuf, Type? returnType,
        long textThreshold)
    {
        if (returnTypeIsProtobuf
            || (returnType?.IsAssignableTo(typeof(Stream)) == true)
            || (textThreshold <= 0))
        {
            return ReturnTransport.Stream;
        }

        return ReturnTransport.Text;
    }

    /// <summary>
    ///     The wire size JavaScript compares a serialized return against: the configured
    ///     <see cref="ServerTextReturnThreshold" /> in Blazor Server, <see cref="TextReturnThreshold" /> in
    ///     WebAssembly and Hybrid, or the call's payload limit when that is
    ///     smaller. Any payload over the limit then arrives as a stream, whose reader rejects it before allocating
    ///     it, with the same message the streamed path has always given.
    /// </summary>
    internal static long GetTextReturnThreshold(long maxAllowedSize, bool isServer)
    {
        return Math.Min(isServer ? ServerTextReturnThreshold : TextReturnThreshold, maxAllowedSize);
    }

    /// <summary>
    ///     Reads the answer of <c>invokeSerializedMethodForText</c>: the text deserialized with GeoBlazor's options,
    ///     or the stream JavaScript chose for a payload over the threshold.
    /// </summary>
    internal static async Task<T?> ReadSerializedReturn<T>(SerializedReturn? serializedReturn,
        IJSObjectReference js, long maxAllowedSize, CancellationToken cancellationToken)
    {
        if (serializedReturn?.Stream is { } streamRef)
        {
            return await streamRef.ReadJsStreamReferenceAsJSON<T>(maxAllowedSize, cancellationToken);
        }

        if (serializedReturn?.JSON is not { } json)
        {
            return default;
        }

        // JavaScript already sent anything over the limit as a stream; this guards a caller that did not.
        if (((long)json.Length * 3 > maxAllowedSize) && (Encoding.UTF8.GetByteCount(json) > maxAllowedSize))
        {
            throw new ArgumentOutOfRangeException(nameof(maxAllowedSize), maxAllowedSize,
                PayloadSizeLimitMessage(Encoding.UTF8.GetByteCount(json), maxAllowedSize));
        }

        return (T?)IJSStreamReferenceExtensions.DeserializeJsJSON(json, typeof(T),
            () => IJSStreamReferenceExtensions.GetJsonSerializerOptionsForReference(js));
    }

    /// <summary>
    ///     Reads the answer of <c>invokeSerializedMethod</c>, whose shape depends on what crossed. A protobuf return
    ///     arrives in the binary envelope, carrying either the base64 text or a stream; every other return on this
    ///     path arrives as a stream reference.
    /// </summary>
    /// <param name="js">The object reference the method is invoked on.</param>
    /// <param name="methodRecord">The method record, which names the method to invoke.</param>
    /// <param name="returnTypeIsProtobuf">Whether the return takes the protobuf path.</param>
    /// <param name="protoReturnTypeName">The protobuf serialization record name the return is read as.</param>
    /// <param name="textThreshold">
    ///     The largest payload, in bytes as sent, that may cross in the call. Zero streams every return.
    /// </param>
    /// <param name="parameterList">The type keys and values of the call's parameters.</param>
    /// <param name="cancellationToken">A token to cancel the call.</param>
    /// <returns>
    ///     The payload as a stream reference, which the caller reads and disposes, or null when JavaScript
    ///     answered with nothing.
    /// </returns>
    private static async Task<IJSStreamReference?> ReadStreamedReturn(IJSObjectReference js,
        SerializableMethodRecord methodRecord, bool returnTypeIsProtobuf, string? protoReturnTypeName,
        long textThreshold, List<object?> parameterList, CancellationToken cancellationToken)
    {
        object?[] arguments =
        [
            methodRecord.MethodName, true, returnTypeIsProtobuf, protoReturnTypeName, textThreshold, .. parameterList
        ];

        if (!returnTypeIsProtobuf)
        {
            return await js.InvokeAsync<IJSStreamReference?>("invokeSerializedMethod", cancellationToken, arguments);
        }

        SerializedBinaryReturn? binaryReturn = await js.InvokeAsync<SerializedBinaryReturn?>("invokeSerializedMethod",
            cancellationToken, arguments);

        return binaryReturn?.ToStreamReference();
    }

    /// <summary>
    ///     The type a protobuf collection read builds for a return container: an array when the container
    ///     accepts one, a <see cref="List{T}" /> when the container names that concrete list, or null when
    ///     the container accepts neither and must stay on the JSON path.
    /// </summary>
    /// <remarks>
    ///     An array satisfies every list interface the generator emits (`IEnumerable{T}`,
    ///     `IReadOnlyList{T}`, `IReadOnlyCollection{T}`), but not `List{T}`, which is why the concrete list is
    ///     a second case rather than a cast after the fact.
    /// </remarks>
    private static Type? ResolveCollectionContainerType(Type containerType, Type elementType)
    {
        Type arrayType = elementType.MakeArrayType();

        if (containerType.IsAssignableFrom(arrayType))
        {
            return arrayType;
        }

        Type listType = typeof(List<>).MakeGenericType(elementType);

        return containerType.IsAssignableFrom(listType) ? listType : null;
    }

    /// <summary>
    ///     Builds the collection container the caller's return type asks for from the elements a protobuf
    ///     collection read produced.
    /// </summary>
    private static bool TryBuildCollectionContainer(Type containerType, Type elementType,
        IProtobufSerializable[] elements, out object? container)
    {
        container = null;
        Type? containerShape = ResolveCollectionContainerType(containerType, elementType);

        if (containerShape is null)
        {
            return false;
        }

        if (containerShape.IsArray)
        {
            Array typedArray = Array.CreateInstance(elementType, elements.Length);
            Array.Copy(elements, typedArray, elements.Length);
            container = typedArray;

            return true;
        }

        IList typedList = (IList)Activator.CreateInstance(containerShape, elements.Length)!;

        foreach (IProtobufSerializable element in elements)
        {
            typedList.Add(element);
        }

        container = typedList;

        return true;
    }

    /// <summary>
    ///     Invokes a JS method that returns a raw ArcGIS object (e.g. a Handle) that cannot be deserialized via
    ///     System.Text.Json. Reuses the same method-record lookup and argument marshaling as <see cref="InvokeJsMethod{T}" />,
    ///     but returns the result as an <see cref="IJSObjectReference" /> via the non-stream return path.
    /// </summary>
    public static async Task<IJSObjectReference?> InvokeJsMethodForObjectRef<TIgnored>(this IJSObjectReference js,
        string method = "", string className = "",
        CancellationToken cancellationToken = default,
        params object?[] parameters)
    {
        SerializableMethodRecord methodRecord = GetMethodRecord<TIgnored>(method, className, false, parameters);
        await using AbortManagerScope abortManagerScope = new();
        List<object?> parameterList = await GenerateSerializedParameters(methodRecord, parameters, js, abortManagerScope);

        return await js.InvokeAsync<IJSObjectReference?>("invokeSerializedMethod", cancellationToken,
            [methodRecord.MethodName, false, false, null, 0, .. parameterList]);
    }

    private static SerializableMethodRecord GetMethodRecord<T>(string method, string className, bool returnsVoid,
        object?[] providedParameters)
    {
        ImmutableArray<SerializableMethodRecord> classMethods =
            Volatile.Read(ref _serializableMethods).GetOrAdd(className, _ => []);
        Type requestedReturnType = typeof(T);
        bool generatedMetadataKnewTheShape = false;
        SerializableMethodRecord? compatibleRecord = null;

        // One pass over the records the generator emitted for this class. Matching on name and arity alone is
        // not enough: many components expose same-arity overloads with different parameter shapes (the scalar
        // Buffer(Geometry, double, ...) versus the collection Buffer(IEnumerable<Geometry>,
        // IEnumerable<double>, ...)). Binding a collection call to a scalar record made ProcessParameter treat
        // the collection as a scalar and throw IndexOutOfRange.
        foreach (SerializableMethodRecord generatedRecord in classMethods)
        {
            if (!NameAndArityMatch(generatedRecord, method, providedParameters.Length, returnsVoid))
            {
                continue;
            }

            generatedMetadataKnewTheShape = true;

            if ((compatibleRecord is null)
                && ParametersMatchProvidedValues(generatedRecord, providedParameters, requestedReturnType, returnsVoid))
            {
                compatibleRecord = generatedRecord;
                break;
            }
        }

        if (compatibleRecord is null && !generatedMetadataKnewTheShape)
        {
            // The generator emitted no record for this shape, which is the case its syntax-only inference
            // deliberately leaves out. Build the record here, publish it for the next call, and use it now.
            foreach (SerializableMethodRecord fallbackRecord in GenerateFallbackMethodRecords<T>(method, className,
                         returnsVoid, providedParameters))
            {
                if (ParametersMatchProvidedValues(fallbackRecord, providedParameters, requestedReturnType, returnsVoid))
                {
                    compatibleRecord = fallbackRecord;
                    break;
                }
            }
        }

        if (compatibleRecord is not null)
        {
            return compatibleRecord;
        }

        SerializableMethodRecord inferredRecord = new(method.ToLowerFirstChar(),
            providedParameters.Select(GetSerializableParameterRecord).ToArray(),
            GetSerializableReturnRecord<T>(returnsVoid));

        if (providedParameters.All(p => p is not null))
        {
            PublishMethodRecords(className, [inferredRecord]);
        }

        return inferredRecord;
    }

    /// <summary>
    ///     Builds the method records a lookup that missed the generated metadata can fall back on. Property
    ///     access has a known shape; any other name is probed by reflection; and a class name that resolves to
    ///     no GeoBlazor type has nothing to probe, so the caller infers the record from the values it was handed
    ///     instead of failing the interop call.
    /// </summary>
    private static ImmutableArray<SerializableMethodRecord> GenerateFallbackMethodRecords<T>(string method,
        string className, bool returnsVoid, object?[] providedParameters)
    {
        if (method == GeoBlazorSerialization.GET_PROPERTY)
        {
            ImmutableArray<SerializableMethodRecord> propertyRecords = [GenerateGetPropertyRecord<T>()];
            PublishMethodRecords(className, propertyRecords);

            return propertyRecords;
        }

        if (method == GeoBlazorSerialization.SET_PROPERTY)
        {
            ImmutableArray<SerializableMethodRecord> propertyRecords = [GenerateSetPropertyRecord<T>()];
            PublishMethodRecords(className, propertyRecords);

            return propertyRecords;
        }

        Type? classType = Array.Find(GeoBlazorMetaData.GeoblazorTypes, t => t.Name == className);

        if (classType is null)
        {
            return [];
        }

        List<SerializableMethodRecord> reflectedRecords = [];

        foreach (MethodInfo methodInfo in classType.GetMethods(BindingFlags.Instance | BindingFlags.Public))
        {
            if (!string.Equals(methodInfo.Name, method, StringComparison.OrdinalIgnoreCase)
                || (methodInfo.GetParameters().Length != providedParameters.Length)
                || !methodInfo.ReturnType.IsGenericType)
            {
                continue;
            }

            List<SerializableParameterRecord> methodParams = [];

            foreach (ParameterInfo paramInfo in methodInfo.GetParameters())
            {
                methodParams.Add(CreateParameterRecord(paramInfo.ParameterType, paramInfo));
            }

            SerializableParameterRecord? returnRecord = null;

            if (!returnsVoid && (methodInfo.ReturnType != typeof(void)))
            {
                ParameterInfo returnParamInfo = methodInfo.ReturnParameter;
                Type returnType = returnParamInfo.ParameterType;
                returnRecord = CreateParameterRecord(returnType, returnParamInfo);

                if (returnRecord.Type.IsGenericType)
                {
                    continue;
                }
            }

            reflectedRecords.Add(new SerializableMethodRecord(method.ToLowerFirstChar(), [.. methodParams],
                returnRecord));
        }

        ImmutableArray<SerializableMethodRecord> fallbackRecords = [.. reflectedRecords];
        PublishMethodRecords(className, fallbackRecords);

        return fallbackRecords;
    }

    private static bool NameAndArityMatch(SerializableMethodRecord generatedRecord, string method, int parameterCount,
        bool returnsVoid)
    {
        return string.Equals(generatedRecord.MethodName, method, StringComparison.OrdinalIgnoreCase)
            && (generatedRecord.Parameters.Length == parameterCount)
            && ((generatedRecord.ReturnValue is null && returnsVoid)
                || (generatedRecord.ReturnValue is not null && !returnsVoid));
    }

    private static void PublishMethodRecords(string className, ImmutableArray<SerializableMethodRecord> methodRecords)
    {
        ConcurrentDictionary<string, ImmutableArray<SerializableMethodRecord>> methods =
            Volatile.Read(ref _serializableMethods);

        foreach (SerializableMethodRecord methodRecord in methodRecords)
        {
            // Copy-on-write: AddOrUpdate publishes a new ImmutableArray, so a reader already enumerating the
            // previous value is unaffected, and an inferred signature already present is not added a second time.
            methods.AddOrUpdate(className,
                _ => [methodRecord],
                (_, existing) => ContainsMethodRecord(existing, methodRecord) ? existing : existing.Add(methodRecord));
        }
    }

    private static bool ContainsMethodRecord(ImmutableArray<SerializableMethodRecord> methodRecords,
        SerializableMethodRecord candidate)
    {
        foreach (SerializableMethodRecord methodRecord in methodRecords)
        {
            if (MethodRecordsMatch(methodRecord, candidate))
            {
                return true;
            }
        }

        return false;
    }

    private static bool MethodRecordsMatch(SerializableMethodRecord first, SerializableMethodRecord second)
    {
        return string.Equals(first.MethodName, second.MethodName, StringComparison.OrdinalIgnoreCase)
            && first.Parameters.SequenceEqual(second.Parameters)
            && first.ReturnValue == second.ReturnValue;
    }

    // Returns true when the stored method record's parameter types (and return type) are compatible
    // with the values actually being passed, so an arity match to the wrong overload is not selected.
    private static bool ParametersMatchProvidedValues(SerializableMethodRecord m, object?[] providedParameters,
        Type requestedReturnType, bool returnsVoid)
    {
        if (m.Parameters.Length != providedParameters.Length)
        {
            return false;
        }

        for (int i = 0; i < m.Parameters.Length; i++)
        {
            Type? providedParameterType = providedParameters[i]?.GetType();

            if (providedParameterType is not null &&
                providedParameterType.IsGenericType &&
                (providedParameterType.GetGenericTypeDefinition() == typeof(Nullable<>)))
            {
                providedParameterType = Nullable.GetUnderlyingType(providedParameterType)!;
            }

            SerializableParameterRecord methodParam = m.Parameters[i];

            if (providedParameterType is null)
            {
                if (!methodParam.IsNullable)
                {
                    return false;
                }
            }
            else if (!providedParameterType.IsAssignableTo(methodParam.Type))
            {
                return false;
            }
        }

        if (returnsVoid)
        {
            return true;
        }

        // The source generator builds the record's return type from syntax alone, stripping every `?`, so a
        // method returning Task<double?> yields typeof(double) while typeof(T) here is Nullable<double>.
        // Unwrap before comparing, exactly as the parameter loop above does.
        if (requestedReturnType.IsGenericType &&
            (requestedReturnType.GetGenericTypeDefinition() == typeof(Nullable<>)))
        {
            requestedReturnType = Nullable.GetUnderlyingType(requestedReturnType)!;
        }

        return requestedReturnType == m.ReturnValue?.Type;
    }

    private static SerializableMethodRecord GenerateGetPropertyRecord<T>()
    {
        return new SerializableMethodRecord(GeoBlazorSerialization.GET_PROPERTY.ToLowerFirstChar(),
            [CreateParameterRecord(typeof(string), null)], GetSerializableReturnRecord<T>(false));
    }

    private static SerializableMethodRecord GenerateSetPropertyRecord<T>()
    {
        return new SerializableMethodRecord(GeoBlazorSerialization.SET_PROPERTY.ToLowerFirstChar(),
            [CreateParameterRecord(typeof(string), null), CreateParameterRecord(typeof(T), null)], GetSerializableReturnRecord<T>(false));
    }

    private static async Task<List<object?>> GenerateSerializedParameters(SerializableMethodRecord methodRecord,
        object?[] parameters, IJSObjectReference js, AbortManagerScope abortManagerScope)
    {
        List<object?> serializedParameters = [];

        for (int i = 0; i < parameters.Length; i++)
        {
            SerializedParameter serializedParameter = await ProcessParameter(parameters[i], methodRecord.Parameters[i],
                js, abortManagerScope);

            serializedParameters.Add(serializedParameter.Key);
            serializedParameters.Add(serializedParameter.Value);
        }

        return serializedParameters;
    }

    /// <summary>
    ///     Marshals one parameter: the JavaScript type key for it and the value that crosses beside that key.
    /// </summary>
    /// <param name="parameterValue">
    ///     The original parameter to process.
    /// </param>
    /// <param name="parameterRecord">
    ///     The SerializableParameterRecord for the parameter.
    /// </param>
    /// <param name="js">
    ///     The current class instance JS object reference
    /// </param>
    /// <param name="abortManagerScope">
    ///     The current abort manager scope.
    /// </param>
    private static async Task<SerializedParameter> ProcessParameter(object? parameterValue,
        SerializableParameterRecord parameterRecord, IJSObjectReference js, AbortManagerScope abortManagerScope)
    {
        if (parameterValue is null)
        {
            return new SerializedParameter("null", null);
        }

        Type paramType = parameterRecord.Type;

        if (paramType == typeof(CancellationToken))
        {
            AbortManager abortManager = new(js);
            CancellationToken token = (CancellationToken)parameterValue;
            IJSObjectReference value = await abortManager.CreateAbortSignal(token);
            abortManagerScope.Add(abortManager, token);

            return new SerializedParameter("abortSignal", value);
        }

        if (simpleTypes.Contains(paramType) || paramType.IsPrimitive)
        {
            return new SerializedParameter(GetKey(paramType), parameterValue);
        }

        if (paramType.IsAssignableTo(typeof(IJSObjectReference)))
        {
            return new SerializedParameter("JsObject", parameterValue);
        }

        if (parameterValue is Stream streamVal)
        {
            DotNetStreamReference streamRef = new(streamVal);

            return new SerializedParameter("StreamReference", streamRef);
        }

        if (paramType.IsEnum)
        {
            // serialize the enum through its [JsonConverter], which writes the member's [EnumMember] literal
            string stringValue = JsonSerializer.Serialize(parameterValue, GeoBlazorSerialization.JsonSerializerOptions);

            // pass as type string so JS can parse correctly
            return new SerializedParameter(nameof(String), stringValue);
        }

        if (paramType.IsGenericType && (paramType.GetGenericTypeDefinition() == typeof(Nullable<>)))
        {
            Type underlyingType = Nullable.GetUnderlyingType(paramType)!;
            object underlyingValue = Convert.ChangeType(parameterValue, underlyingType);

            return await ProcessParameter(underlyingValue,
                parameterRecord with { Type = underlyingType, IsNullable = true }, js, abortManagerScope);
        }

        if (parameterValue is IList list && !geoblazorEnumerableTypes.Contains(paramType))
        {
            Type genericType = parameterRecord.SingleType ?? (paramType.IsArray
                ? paramType.GetElementType()!
                : paramType.GenericTypeArguments[0]);

            // One read of the protobuf map decides both the key and whether the items cross as protobuf.
            if (ProtoContractTypes.TryGetValue(genericType, out Type? genericContractType))
            {
                object protobufParameter = list.ToProtobufCollectionParameter(genericType);

                return new SerializedParameter($"{GetContractName(genericContractType)}Collection", protobufParameter);
            }

            return new SerializedParameter($"{genericType.Name}Collection", parameterValue.ToJsonParameter());
        }

        if (ProtoContractTypes.TryGetValue(paramType, out Type? protobufContractType))
        {
            object protobufParameter = parameterValue.ToProtobufParameter(paramType);

            return new SerializedParameter(GetContractName(protobufContractType), protobufParameter);
        }

        if (parameterValue is AttributesDictionary attributesDictionary)
        {
            AttributeSerializationRecord[] serializedItems = attributesDictionary.ToProtobufArray();
            AttributeCollectionSerializationRecord collection = new(serializedItems);
            MemoryStream memoryStream = new();
            Serializer.Serialize(memoryStream, collection);

            if (ParameterShouldStream(memoryStream.Length))
            {
                memoryStream.Seek(0, SeekOrigin.Begin);

                return new SerializedParameter(nameof(AttributesDictionary), new DotNetStreamReference(memoryStream));
            }

            byte[] data = memoryStream.ToArray();
            await memoryStream.DisposeAsync();

            return new SerializedParameter(nameof(AttributesDictionary), data);
        }

        // the protobuf contract map was already read above, so this crosses as plain JSON under its CLR type name
        return new SerializedParameter(paramType.Name, parameterValue.ToJsonParameter());
    }

    /// <summary>
    ///     Serializes one object parameter with GeoBlazor's options and decides how it crosses.
    /// </summary>
    /// <remarks>
    ///     Blazor Server used to stream every object parameter. Below the threshold the JSON text crosses in the
    ///     call itself, which saves the stream's fixed cost, measured at about 0.8 ms per parameter; above it the
    ///     stream keeps a payload of any size working. Outside Server the parameter crosses as text, as before.
    ///     The payload is serialized once into one buffer, which either yields the text or becomes the stream, so
    ///     a large parameter is never copied twice.
    /// </remarks>
    private static object ToJsonParameter<T>(this T obj)
    {
        MemoryStream memoryStream = new();
        JsonSerializer.Serialize(memoryStream, obj, GeoBlazorSerialization.JsonSerializerOptions);
        long length = memoryStream.Length;

        if (ParameterShouldStream(length))
        {
            memoryStream.Seek(0, SeekOrigin.Begin);

            return new DotNetStreamReference(memoryStream);
        }

        // The stream is one this method created with the parameterless constructor, so its buffer is exposable
        // and holds exactly the serialized bytes.
        string json = Encoding.UTF8.GetString(memoryStream.GetBuffer(), 0, (int)length);
        memoryStream.Dispose();

        return json;
    }

    private static string GetKey(Type type)
    {
        return ProtoContractTypes.TryGetValue(type, out Type? protoContractType)
            ? GetContractName(protoContractType)
            : type.Name;
    }

    /// <summary>
    ///     The name a protobuf parameter crosses under, which is the contract name rather than the serialization
    ///     record type's CLR name.
    /// </summary>
    private static string GetContractName(Type protoContractType)
    {
        return protoContractType.GetCustomAttribute<ProtoContractAttribute>()!.Name;
    }

    private static SerializableParameterRecord GetSerializableParameterRecord(object? parameter)
    {
        if (parameter is null)
        {
            return new SerializableParameterRecord(typeof(object), true,
                null, false);
        }

        Type paramType = parameter.GetType();

        return CreateParameterRecord(paramType, null);
    }

    private static SerializableParameterRecord GetSerializableReturnRecord<T>(bool returnsVoid)
    {
        if (returnsVoid)
        {
            return new SerializableParameterRecord(typeof(void), false,
                null, false);
        }

        Type returnType = typeof(T);

        return CreateParameterRecord(returnType, null);
    }

    private static SerializableParameterRecord CreateParameterRecord(Type paramType, ParameterInfo? parameterInfo)
    {
        if (paramType.Name.StartsWith("Task") || paramType.Name.StartsWith("ValueTask"))
        {
            paramType = paramType.IsGenericType
                ? paramType.GenericTypeArguments[0]
                : typeof(void);
        }

        if (simpleTypes.Contains(paramType)

            // these types will trigger the "isCollection" check below, but should be treated as single types
            || geoblazorEnumerableTypes.Contains(paramType))
        {
            return new SerializableParameterRecord(paramType, true,
                null, false);
        }

        if (paramType.Name.Contains("AnonymousType"))
        {
            // anonymous object
            return new SerializableParameterRecord(typeof(object), true,
                null, false);
        }

        if (paramType == typeof(AttributesDictionary))
        {
            return new SerializableParameterRecord(typeof(AttributesDictionary), true,
                typeof(AttributeSerializationRecord), false);
        }

        bool typeIsNullable = IsTypeNullable(paramType)
            || (parameterInfo is not null && IsParameterNullable(parameterInfo));

        // unwrap nullable types
        if (typeIsNullable && paramType.IsGenericType && (paramType.GetGenericTypeDefinition() == typeof(Nullable<>)))
        {
            paramType = Nullable.GetUnderlyingType(paramType)!;
        }

        bool isCollection = paramType.IsAssignableTo(typeof(IEnumerable))
            && !paramType.IsAssignableTo(typeof(IDictionary));

        Type? collectionType = isCollection
            ? paramType.IsArray
                ? paramType.GetElementType()
                : paramType.GenericTypeArguments[0]
            : null;

        bool collectionTypeIsNullable = IsTypeNullable(collectionType);

        return new SerializableParameterRecord(paramType, typeIsNullable,
            collectionType, collectionTypeIsNullable);
    }

    private static bool IsParameterNullable(ParameterInfo paramInfo)
    {
        // NullabilityInfoContext caches what it reflects in a plain Dictionary and is documented as not
        // thread-safe. Interop callbacks do run at once - the browser suite answers several searches in parallel
        // against one server - so a shared instance gets its dictionary corrupted, and every later nullability
        // lookup in the process throws "Operations that change non-concurrent collections must have exclusive
        // access" from the framework's own FindValue. One instance per thread keeps each cache private while
        // still amortizing the reflection across the calls made on that thread.
        threadNullabilityContext ??= new NullabilityInfoContext();
        NullabilityInfo nullabilityInfo = threadNullabilityContext.Create(paramInfo);

        return nullabilityInfo.ReadState == NullabilityState.Nullable;
    }

    private static bool IsTypeNullable(Type? type)
    {
        return type is { IsGenericType: true }
            && (type.GetGenericTypeDefinition() == typeof(Nullable<>));
    }

    [ThreadStatic]
    private static NullabilityInfoContext? threadNullabilityContext;

    private static readonly HashSet<Type> simpleTypes =
    [
        typeof(string), typeof(char), typeof(bool), typeof(byte), typeof(sbyte), typeof(short),
        typeof(ushort), typeof(int), typeof(uint), typeof(long), typeof(ulong), typeof(float),
        typeof(double), typeof(decimal), typeof(DateTime), typeof(DateTimeOffset), typeof(TimeSpan),
        typeof(Guid), typeof(DateOnly), typeof(TimeOnly)
    ];

    private static readonly HashSet<Type> geoblazorEnumerableTypes =
    [
        typeof(MapPath), typeof(MapPoint)
    ];

    private static readonly object initializationLock = new();

    private static readonly HashSet<Type> registeredProtoTypes = [];

    private static bool runtimeModelCompiled;

    private static ConcurrentDictionary<string, ImmutableArray<SerializableMethodRecord>> _serializableMethods = new();

    /// <summary>
    ///     One marshaled parameter: the JavaScript type key and the value that crosses beside it.
    /// </summary>
    private readonly record struct SerializedParameter(string Key, object? Value);

    private static long _defaultMaxPayloadSize = ShippedDefaultMaxPayloadSize;

    private static long _serverTextReturnThreshold = ShippedServerTextReturnThreshold;

    private sealed class AbortManagerScope : IAsyncDisposable
    {
        public void Add(AbortManager abortManager, CancellationToken token)
        {
            _abortManagers.Add((abortManager, token));
        }

        public async ValueTask DisposeAsync()
        {
            foreach ((AbortManager abortManager, CancellationToken token) in _abortManagers)
            {
                await abortManager.DisposeAbortController(token);
            }
        }

        private readonly List<(AbortManager Manager, CancellationToken Token)> _abortManagers = [];
    }
}

/// <summary>
///     Represents metadata about a serializable method including its name, parameters, and return type.
/// </summary>
/// <param name="MethodName">The name of the method.</param>
/// <param name="Parameters">The parameters of the method.</param>
/// <param name="ReturnValue">The return value information, if any.</param>
public record SerializableMethodRecord(
    string MethodName,
    SerializableParameterRecord[] Parameters,
    SerializableParameterRecord? ReturnValue);

/// <summary>
///     Represents metadata about a serializable parameter including its type and nullability.
/// </summary>
/// <param name="Type">The type of the parameter.</param>
/// <param name="IsNullable">Whether the parameter is nullable.</param>
/// <param name="SingleType">The single generic type argument, if applicable.</param>
/// <param name="SingleTypeIsNullable">Whether the single generic type argument is nullable, if applicable.</param>
public record SerializableParameterRecord(Type Type, bool IsNullable, Type? SingleType, bool SingleTypeIsNullable);
