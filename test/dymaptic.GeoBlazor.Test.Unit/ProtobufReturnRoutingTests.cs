using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Serialization;
using dymaptic.GeoBlazor.Settings;
using Microsoft.JSInterop;
using ProtoBuf;
using System.Collections.Immutable;
using System.Reflection;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Regression coverage. A method that returns a collection takes the protobuf binary
///     path only when the element type of the return record (not the container type) is looked up in
///     <see cref="JsSyncManager.ProtoCollectionTypes" />. `Point[]` is never a key in
///     <see cref="JsSyncManager.ProtoContractTypes" />, so before the fix every ordinary collection return
///     was reported as non-protobuf and fell back to a streamed-JSON read on Blazor Server.
/// </summary>
[TestClass]
[DoNotParallelize]
public class ProtobufReturnRoutingTests
{
    [TestMethod]
    public async Task IndividualReturnTakesProtobufPath()
    {
        using RoutingScope scope = new(PointRecordBytes());

        Point point = await scope.Js.InvokeJsMethod<Point>("GetPoint", ClassName, null,
            CancellationToken.None, []);

        Assert.IsTrue(scope.Js.ReturnAsProtobuf,
            "A registered single return type must request the protobuf path.");
        Assert.AreEqual("Geometry", scope.Js.SerdeRecordName,
            "The single return must name the Geometry serialization record.");
        Assert.AreEqual(42.5, point.Longitude!.Value);
        Assert.AreEqual(-11.25, point.Latitude!.Value);
    }

    [TestMethod]
    public async Task CollectionReturnTakesProtobufCollectionPath()
    {
        using RoutingScope scope = new(PointCollectionRecordBytes());

        Point[] points = await scope.Js.InvokeJsMethod<Point[]>("GetPoints", ClassName, null,
            CancellationToken.None, []);

        Assert.IsTrue(scope.Js.ReturnAsProtobuf,
            "A collection return with a serialization record must request the protobuf path instead of streamed JSON.");
        Assert.AreEqual("GeometryCollection", scope.Js.SerdeRecordName,
            "The collection return must name the GeometryCollection serialization record, not a fallback to JSON.");
        Assert.HasCount(2, points);
        Assert.AreEqual(1.0, points[0].Longitude!.Value);
        Assert.AreEqual(3.0, points[1].Longitude!.Value);
    }

    [TestMethod]
    public async Task CollectionReturnBuildsTheContainerTheCallerAskedFor()
    {
        using RoutingScope scope = new(PointCollectionRecordBytes());

        // GetPointList is the synthetic record for this case: a List<T> container, which an array is not
        // assignable to. The read path used to build a SingleType[] and cast it to T, which threw
        // InvalidCastException for a list.
        List<Point> points = await scope.Js.InvokeJsMethod<List<Point>>("GetPointList", ClassName, null,
            CancellationToken.None, []);

        Assert.AreEqual("GeometryCollection", scope.Js.SerdeRecordName);
        Assert.HasCount(2, points);
        Assert.AreEqual(1.0, points[0].Longitude!.Value);
        Assert.AreEqual(3.0, points[1].Longitude!.Value);
    }

    [TestMethod]
    public void UnsupportedReturnContainersAreNotReportedAsProtobuf()
    {
        using RoutingScope scope = new([]);

        // The record-generation pattern emits a null single type for a container with no one element type:
        // a non-generic IEnumerable and a multi-argument generic such as Dictionary<TKey, TValue>. The
        // routing decision must leave those on the JSON path rather than claim them as protobuf collections.
        SerializableParameterRecord nonGenericEnumerable =
            new(typeof(System.Collections.IEnumerable), true, null, false);
        SerializableParameterRecord multiArgumentGeneric =
            new(typeof(Dictionary<string, string>), true, null, false);

        // HashSet<T> has a single element type, but neither an array nor a List<T> is assignable to it, so
        // the protobuf read could not build the container and the return must stay on the JSON path.
        SerializableParameterRecord unconstructibleContainer =
            new(typeof(HashSet<Point>), true, typeof(Point), false);

        Assert.IsFalse(JsSyncManager.TryResolveProtobufReturn(nonGenericEnumerable.Type, nonGenericEnumerable, out _),
            "A non-generic IEnumerable return must not be claimed by the protobuf mapping.");
        Assert.IsFalse(JsSyncManager.TryResolveProtobufReturn(multiArgumentGeneric.Type, multiArgumentGeneric, out _),
            "A multi-argument generic return must not be claimed by the protobuf mapping.");
        Assert.IsFalse(JsSyncManager.TryResolveProtobufReturn(unconstructibleContainer.Type,
                unconstructibleContainer, out _),
            "A container the protobuf read cannot build must not be claimed by the protobuf mapping.");
    }

    private static byte[] PointRecordBytes()
    {
        GeometrySerializationRecord record = new("point-id", "point", null, null)
        {
            Longitude = 42.5,
            Latitude = -11.25
        };

        using MemoryStream stream = new();
        Serializer.Serialize(stream, record);

        return stream.ToArray();
    }

    private static byte[] PointCollectionRecordBytes()
    {
        GeometrySerializationRecord first = new("first", "point", null, null)
        {
            Longitude = 1.0,
            Latitude = 10.0
        };
        GeometrySerializationRecord second = new("second", "point", null, null)
        {
            Longitude = 3.0,
            Latitude = 30.0
        };

        GeometryCollectionSerializationRecord collection = new([first, second]);

        using MemoryStream stream = new();
        Serializer.Serialize(stream, collection);

        return stream.ToArray();
    }

    private const string ClassName = "ProtobufReturnRoutingTestsComponent";

    /// <summary>
    ///     Publishes the method records the routing test needs and swaps in the real generated protobuf
    ///     dictionaries, restoring every mutated static on dispose so no sibling test observes the change.
    /// </summary>
    private sealed class RoutingScope : IDisposable
    {
        public RoutingScope(byte[] returnPayload)
        {
            _originalContractTypes = JsSyncManager.ProtoContractTypes;
            _originalCollectionTypes = JsSyncManager.ProtoCollectionTypes;
            _originalIsServer = isServerField.GetValue(null);

            JsSyncManager.ProtoContractTypes = GeoBlazorSerializationData.ProtoContractTypes;
            JsSyncManager.ProtoCollectionTypes = GeoBlazorSerializationData.ProtoCollectionTypes;
            isServerField.SetValue(null, true);

            publishMethodRecords.Invoke(null,
            [
                ClassName,
                ImmutableArray.Create(
                    new SerializableMethodRecord("GetPoint", [],
                        new SerializableParameterRecord(typeof(Point), false, null, false)),
                    new SerializableMethodRecord("GetPoints", [],
                        new SerializableParameterRecord(typeof(Point[]), false, typeof(Point), false)),
                    new SerializableMethodRecord("GetPointList", [],
                        new SerializableParameterRecord(typeof(List<Point>), false, typeof(Point), false)))
            ]);

            Js = new RoutingJsObjectReference(returnPayload);
        }

        public RoutingJsObjectReference Js { get; }

        public void Dispose()
        {
            JsSyncManager.ProtoContractTypes = _originalContractTypes;
            JsSyncManager.ProtoCollectionTypes = _originalCollectionTypes;
            isServerField.SetValue(null, _originalIsServer);
        }

        private static readonly FieldInfo isServerField = typeof(BlazorEnvironment)
            .GetField("<IsServer>k__BackingField", BindingFlags.NonPublic | BindingFlags.Static)!;

        private static readonly MethodInfo publishMethodRecords = typeof(JsSyncManager)
            .GetMethod("PublishMethodRecords", BindingFlags.NonPublic | BindingFlags.Static)!;

        private readonly Dictionary<Type, Type> _originalContractTypes;
        private readonly Dictionary<Type, Type> _originalCollectionTypes;
        private readonly object? _originalIsServer;
    }

    private sealed class RoutingJsObjectReference(byte[] payload) : IJSObjectReference
    {
        public bool ReturnAsProtobuf { get; private set; }

        public string? SerdeRecordName { get; private set; }

        public object? TextThreshold { get; private set; }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            throw new InvalidOperationException(
                $"The non-stream interop call '{identifier}' was used; a protobuf return must use the stream call.");
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            Assert.AreEqual("invokeSerializedMethod", identifier);
            ReturnAsProtobuf = args is { Length: > 2 } && args[2] is true;
            SerdeRecordName = args is { Length: > 3 } ? args[3] as string : null;
            TextThreshold = args is { Length: > 4 } ? args[4] : null;

            // A protobuf return arrives in the binary envelope; this fake always streams it, which is what a
            // payload over the threshold does.
            var answer = new SerializedBinaryReturn(null, new RoutingStreamReference(payload));

            return ValueTask.FromResult((TValue)(object)answer);
        }

        public ValueTask DisposeAsync()
        {
            return ValueTask.CompletedTask;
        }
    }

    private sealed class RoutingStreamReference(byte[] payload) : IJSStreamReference
    {
        public long Length => payload.Length;

        public ValueTask<Stream> OpenReadStreamAsync(long maxAllowedSize = 512_000,
            CancellationToken cancellationToken = default)
        {
            return ValueTask.FromResult<Stream>(new MemoryStream(payload));
        }

        public ValueTask DisposeAsync()
        {
            return ValueTask.CompletedTask;
        }
    }
}