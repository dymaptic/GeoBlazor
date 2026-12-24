using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;


namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(MapComponentConverter))]
public abstract partial class MapComponent : ComponentBase, IAsyncDisposable, IMapComponent
{
    /// <summary>
    ///     Represents an instance of a JavaScript runtime to which calls may be dispatched.
    /// </summary>
    [Inject]
    [JsonIgnore]
    public IJSRuntime? JsRuntime
    {
        get
        {
            if (field is null && Parent?.JsRuntime is not null)
            {
                field = Parent.JsRuntime;
            }

            return field;
        }
        set;
    }

    /// <summary>
    ///     Manages references to JavaScript modules.
    /// </summary>
    [Inject]
    [JsonIgnore]
    public JsModuleManager? JsModuleManager
    {
        get
        {
            if (field is null && Parent?.JsModuleManager is not null)
            {
                field = Parent.JsModuleManager;
            }

            return field;
        }
        set;
    }

    /// <summary>
    ///     ChildContent defines the ability to add other components within this component in the razor syntax.
    /// </summary>
    [Parameter]
    [JsonIgnore]
    public RenderFragment? ChildContent { get; set; }

    /// <summary>
    ///     The parent MapComponent of this component.
    /// </summary>
    [CascadingParameter(Name = "Parent")]
    [JsonIgnore]
    public MapComponent? Parent { get; set; }

    /// <summary>
    ///     A boolean flag that indicates that the current <see cref="View" /> has finished rendering.
    ///     To listen for a map rendering event, use <see cref="MapRenderRoot.OnViewRendered" />.
    /// </summary>
    [CascadingParameter(Name = "MapRendered")]
    [JsonIgnore]
    public bool MapRendered { get; set; }

    /// <summary>
    ///     The reference to the entry point geoBlazor.js from .NET
    /// </summary>
    [JsonIgnore]
    public IJSObjectReference? CoreJsModule
    {
        get
        {
            field ??= Parent?.CoreJsModule;

            return field;
        }
        set;
    }

    /// <summary>
    ///     The parent <see cref="View" /> of the current component.
    /// </summary>
    [CascadingParameter(Name = "View")]
    [JsonIgnore]
    public View? CascadingView { get; set; }

    /// <summary>
    ///     The parent <see cref="View" /> of the current component.
    /// </summary>
    [Parameter]
    [JsonIgnore]
    public View? View { get; set; }

    /// <summary>
    ///     The ID of the element that renders the current component. It is the Id of the parent <see cref="View" />,
    ///     or, under a top-level <see cref="Map" />, the id that map registers for its element.
    /// </summary>
    public Guid? ViewId
    {
        get => field ??= View?.Id ?? Parent?.ViewId;
        set;
    }

    /// <summary>
    ///     The relevant Layer for the MapComponent. Not always applicable to every component type.
    /// </summary>
    [JsonIgnore]
    [Parameter]
    public virtual ILayer? Layer { get; set; }

    /// <summary>
    ///     The GeoBlazor Id of the relevant Layer for the MapComponent. Not always applicable to every component type.
    /// </summary>
    [Parameter]
    public virtual Guid? LayerId { get; set; }

    /// <summary>
    ///     Indicates the visibility of the component. Default value: true.
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public bool? Visible { get; set; }

    /// <summary>
    ///     A unique identifier, used to track components across .NET and JavaScript. Assigning
    ///     <see cref="Guid.Empty" /> — from any caller, not just the deserializer, including when
    ///     <see cref="DefaultGuidConverter" /> maps a non-Guid id such as "Crime_Map_Demo_710" to Empty — stores a
    ///     newly generated Guid instead and leaves <see cref="IdAssigned" /> false.
    /// </summary>
    [JsonConverter(typeof(DefaultGuidConverter))]
    public Guid Id
    {
        get => _id;
        set
        {
            if (value == Guid.Empty)
            {
                _id = Guid.NewGuid();
                IdAssigned = false;
                return;
            }
            _id = value;
            IdAssigned = true;
        }
    }

    /// <summary>
    ///     Whether <see cref="Id" /> was assigned rather than left at the Id the component was created with. On a
    ///     component read back from JavaScript, only the payload assigns it, so this tells a getter whether JavaScript
    ///     identified the object it returned. The generated property getters use it to keep their previous value's Id
    ///     only when JavaScript sent none.
    /// </summary>
    internal bool IdAssigned { get; private set; }

    /// <summary>
    ///     Assigns <see cref="Id" /> from a read-back payload only when the payload carried one, so a component that
    ///     arrives without an Id keeps <see cref="IdAssigned" /> false instead of looking identified. Reads back the
    ///     assigned Id, or null; it has a getter because <see cref="UpdateGeoBlazorReferences" /> reads every property.
    /// </summary>
    [JsonIgnore]
    internal Guid? ReadbackId
    {
        get => IdAssigned ? _id : null;
        init
        {
            if (value is { } id)
            {
                Id = id;
            }
        }
    }

    /// <summary>
    ///     Whether the component has been disposed.
    /// </summary>
    [JsonIgnore]
    public bool IsDisposed { get; private set; }

    /// <summary>
    ///     The reference to the .NET object that represents the component.
    /// </summary>
    [JsonConverter(typeof(DotNetObjectReferenceJsonConverter))]
    public DotNetObjectReference<MapComponent> DotNetComponentReference => DotNetObjectReference.Create(this);

    /// <summary>
    ///     Handles conversion from .NET CancellationToken to JavaScript AbortController
    /// </summary>
    internal AbortManager? AbortManager { get; set; }

    /// <summary>
    ///     The reference to the JavaScript object that represents the component.
    /// </summary>
    public IJSObjectReference? JsComponentReference { get; set; }

    /// <summary>
    ///     Reflects the type of the component that is being rendered.
    /// </summary>
    [JsonIgnore]
    public Type MapComponentType => field ??= GetType();

    /// <summary>
    ///     The class name of the component, as read by the JavaScript builders.
    /// </summary>
    public string GeoBlazorClassName => field ??= MapComponentType.Name;

    /// <summary>
    ///     Boolean flag to identify if GeoBlazor is running in Blazor Server mode
    /// </summary>
    protected internal bool IsServer => BlazorEnvironment.IsServer;

    /// <summary>
    ///     Boolean flag to identify if GeoBlazor is running in Blazor WebAssembly (client) mode
    /// </summary>
    protected internal bool IsWebAssembly => BlazorEnvironment.IsWebAssembly;

    /// <summary>
    ///     Boolean flag to identify if GeoBlazor is running in Blazor Hybrid (MAUI) mode
    /// </summary>
    protected internal bool IsHybrid => BlazorEnvironment.IsHybrid;

    /// <summary>
    ///     Implements the `IAsyncDisposable` pattern.
    /// </summary>
    public virtual async ValueTask DisposeAsync()
    {
        try
        {
            await CancellationTokenSource.CancelAsync();
            IsDisposed = true;

            if (AbortManager is not null)
            {
                await AbortManager.DisposeAsync();
                AbortManager = null;
            }

            if (Parent is not null && _registered)
            {
                if (!IsLayerOfMap && await Parent.UnregisterGeneratedChildComponent(this))
                {
                    _registered = false;
                }
                else
                {
                    await Parent.UnregisterChildComponent(this);
                    _registered = false;
                }
            }

            foreach ((Delegate Handler, IJSObjectReference JsObjRef) tuple in _watchers.Values)
            {
                IJSObjectReference jsRef = tuple.JsObjRef;
                await jsRef.InvokeVoidAsync("remove");
            }

            _watchers.Clear();

            foreach ((Delegate Handler, IJSObjectReference JsObjRef) tuple in _listeners.Values)
            {
                IJSObjectReference jsRef = tuple.JsObjRef;
                await jsRef.InvokeVoidAsync("remove");
            }

            _listeners.Clear();

            foreach ((Delegate Handler, IJSObjectReference JsObjRef) tuple in _waiters.Values)
            {
                IJSObjectReference jsRef = tuple.JsObjRef;
                await jsRef.InvokeVoidAsync("remove");
            }

            _waiters.Clear();

            // Before this component's own registration goes: a readback child can only be addressed through this
            // component's JavaScript object, and its registration belongs to this component.
            await UnwindReadbackRegistrationsAsync();

            if (CoreJsModule is not null)
            {
                await CoreJsModule.InvokeVoidAsync("disposeMapComponent", Id, ViewId);
            }

            if (JsComponentReference is not null)
            {
                await JsComponentReference.DisposeAsync();
            }
        }
        catch (TaskCanceledException)
        {
            // user cancelled
        }
        catch (JSDisconnectedException)
        {
            // lost connection (page navigation)
        }
        catch (JSException)
        {
            // instance already destroyed
        }
    }

    /// <summary>
    ///     When a <see cref="View" /> is prepared to render, this will check to make sure that all properties with the <see cref="RequiredPropertyAttribute" /> are provided.
    /// </summary>
    /// <exception cref="MissingRequiredChildElementException">
    ///     The consumer needs to provide the missing child component
    /// </exception>
    /// <exception cref="MissingRequiredOptionsChildElementException">
    ///     The consumer needs to provide ONE of the options of child components
    /// </exception>
    [CodeGenerationIgnore]
    public virtual void ValidateRequiredChildren()
    {
        if (_isValidated) return;

        _props ??= GetCachedPropertyInfos();

        IEnumerable<PropertyInfo> requiredParameters = _props.Where(p =>
            Attribute.IsDefined(p, typeof(RequiredPropertyAttribute)));

        List<ComponentOption> options = [];

        foreach (PropertyInfo requiredParameter in requiredParameters)
        {
            Type propType = requiredParameter.PropertyType;
            object? value = requiredParameter.GetValue(this);
            string propName = requiredParameter.Name;

            object[] attributes = requiredParameter.GetCustomAttributes(typeof(RequiredPropertyAttribute), true);

            if (attributes.Length > 0 && attributes[0] is RequiredPropertyAttribute { OtherOptions: not null } attr
                && attr.OtherOptions.Any())
            {
                ComponentOption? optionSet = options.FirstOrDefault(o =>
                    o.Options.Contains(propName));

                if (optionSet is null)
                {
                    optionSet = new ComponentOption();
                    optionSet.Options.Add(propName);

                    foreach (string other in attr.OtherOptions)
                    {
                        optionSet.Options.Add(other);
                    }

                    options.Add(optionSet);
                }

                if (value is not null)
                {
                    optionSet.Found = true;
                }

                continue;
            }

            if (value is null)
            {
                throw new MissingRequiredChildElementException(MapComponentType.Name, propName);
            }

            // lists, arrays
            if (propType.GetInterface(nameof(ICollection)) != null && ((ICollection)value).Count == 0)
            {
                throw new MissingRequiredChildElementException(MapComponentType.Name, propName);
            }
        }

        foreach (ComponentOption option in options)
        {
            if (!option.Found)
            {
                throw new MissingRequiredOptionsChildElementException(MapComponentType.Name, option.Options);
            }
        }

        IEnumerable<PropertyInfo> conditionallyRequiredProps = _props.Where(p =>
            Attribute.IsDefined(p, typeof(ConditionallyRequiredPropertyAttribute)));

        foreach (PropertyInfo condRequiredProp in conditionallyRequiredProps)
        {
            PropertyInfo dependentProp = _props.First(p =>
                p.Name == ((ConditionallyRequiredPropertyAttribute)condRequiredProp
                    .GetCustomAttributes(typeof(ConditionallyRequiredPropertyAttribute), true)[0]).DependentOn);
            object? dependentValue = dependentProp.GetValue(this);

            if (dependentValue is not null)
            {
                object? condValue = condRequiredProp.GetValue(this);

                if (condValue is null)
                {
                    throw new MissingConditionallyRequiredChildElementException(MapComponentType.Name,
                        dependentProp.Name, condRequiredProp.Name);
                }
            }
        }

        _isValidated = true;
    }

    /// <summary>
    ///     Validates source-generated child components.
    /// </summary>
    public virtual void ValidateRequiredGeneratedChildren()
    {
    }

    /// <summary>
    ///     Sets any property to a new value after initial render. Supports all basic types (strings, numbers, booleans, dictionaries) and properties.
    /// </summary>
    /// <param name="propertyName">
    ///     The name of the property to set.
    /// </param>
    /// <param name="value">
    ///     The new value.
    /// </param>
    /// <typeparam name="T">
    ///     The type of the value to set.
    /// </typeparam>
    /// <exception cref="NotSupportedException">
    ///     Throws if the component does not support the SetProperty method.
    /// </exception>
    public virtual async Task SetProperty<T>(string propertyName, T? value)
    {
        if (MapComponentType.GetMethod($"Set{propertyName}") is { } typedMethod)
        {
            Task methodTask = (Task)typedMethod.Invoke(this, [value])!;

            await methodTask.ConfigureAwait(false);

            return;
        }

        try
        {
            _props ??= GetCachedPropertyInfos();
            PropertyInfo? prop = _props.FirstOrDefault(p => p.Name == propertyName);

            if (prop is null)
            {
                throw new NotSupportedException($"The component {MapComponentType.Name} does not have a property named {propertyName}.");
            }

            prop.SetValue(this, value);
            ModifiedParameters[propertyName] = value;

            if (CoreJsModule is null) return;

            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference>("getJsComponent",
                CancellationTokenSource.Token, Id);

            if (JsComponentReference is null)
            {
                throw new NotSupportedException($"The component {MapComponentType.Name} does not currently support the SetProperty method. Please contact dymaptic for support.");
            }

            await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token, JsComponentReference,
                propertyName.ToLowerFirstChar(), value);
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex);
        }
    }

    /// <summary>
    ///     Asynchronously retrieve the current value of any property, based on the property name. You must also define the type of the property in the Generic type.
    /// </summary>
    /// <param name="propertyName">
    ///     The name of the property to get.
    /// </param>
    /// <typeparam name="T">
    ///     The type of the value to get.
    /// </typeparam>
    /// <exception cref="NotSupportedException">
    ///     Throws if the component does not support the GetProperty method.
    /// </exception>
    public virtual async Task<T?> GetProperty<T>(string propertyName)
    {
        if (MapComponentType.GetMethod($"Get{propertyName}") is { } typedMethod)
        {
            Task methodTask = (Task)typedMethod.Invoke(this, [])!;

            await methodTask.ConfigureAwait(false);

            return methodTask.GetType().GetProperty("Result")!.GetValue(methodTask) is T result ? result : default;
        }

        _props ??= GetCachedPropertyInfos();
        PropertyInfo prop = _props.First(p => p.Name == propertyName);
        T? currentValue = (T?)prop.GetValue(this);

        if (CoreJsModule is null)
        {
            // we aren't hooked to JS, so return the current value in memory
            return currentValue;
        }

        JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference>(
            "getJsComponent", CancellationTokenSource.Token, Id);

        if (JsComponentReference is null)
        {
            // we aren't hooked to JS, so return the current value in memory
            return currentValue;
        }

        bool isMapComponent = prop.PropertyType.IsAssignableTo(typeof(MapComponent));
        Type instanceType = typeof(T);
        T? instance = default;

        try
        {
            if (isMapComponent)
            {
                if (currentValue is MapComponent { JsComponentReference: not null })
                {
                    // this component has already been registered
                    return currentValue;
                }

                IJSObjectReference? refResult;

                try
                {
                    // get the JS object reference to compare exact types for instantiation and set child properties
                    // we have to wrap the JsObjectReference because a null will throw an error
                    // https://github.com/dotnet/aspnetcore/issues/52070
                    refResult = (await CoreJsModule!.InvokeAsync<JsObjectRefWrapper?>("getObjectRefForProperty",
                        CancellationTokenSource.Token, JsComponentReference, propertyName.ToLowerFirstChar()))?.Value;
                }
                catch
                {
                    refResult = null;
                }

                try
                {
                    // try using built in deserialization
                    instance = await CoreJsModule!.InvokeAsync<T?>("getProperty",
                        CancellationTokenSource.Token, JsComponentReference, propertyName.ToLowerFirstChar());
                }
                catch
                {
                    // Try to deserialize the object with the JS method. This might fail if we don't have the
                    // all deserialization edge cases handled.
                    try
                    {
                        instance = await CoreJsModule.InvokeAsync<T?>("createGeoBlazorObject",
                            CancellationTokenSource.Token, refResult);
                    }
                    catch
                    {
                        // continue, we'll try to instantiate the object below
                    }

                    if (instanceType.IsAbstract)
                    {
                        if (refResult is null)
                        {
                            return default;
                        }

                        // try to read the "type" from the JS object
                        string? typeName = await CoreJsModule.InvokeAsync<string?>("getProperty",
                            CancellationTokenSource.Token, refResult, "type");

                        // Scan the abstract type's own assembly rather than GeoblazorTypes: the type may live in a
                        // consumer assembly, and the candidate order must stay the same.
                        List<Type> childTypes = Assembly
                            .GetAssembly(instanceType)!
                            .GetTypes()
                            .Where(t => t.IsAssignableTo(instanceType) && !t.IsAbstract && !t.IsInterface)
                            .ToList();

                        // try instantiating each one to read the "type" property
                        if (typeName is null)
                        {
                            instance = (T)Activator.CreateInstance(childTypes.First())!;
                        }
                        else
                        {
                            foreach (Type childType in childTypes)
                            {
                                instance = (T)Activator.CreateInstance(childType)!;
                                string subType = (string)childType.GetProperty("Type")!.GetValue(instance)!;

                                if (subType == typeName)
                                {
                                    break;
                                }
                            }
                        }
                    }
                    else
                    {
                        instance = (T)Activator.CreateInstance(instanceType)!;
                    }
                }

                if (instance is null)
                {
                    return default;
                }

                MapComponent component = (instance as MapComponent)!;
                prop.SetValue(this, instance);
                component.Parent = this;
                component.View = View;

                if (refResult is not null)
                {
                    JsComponentReference = refResult;

                    // register this type in JS
                    await CoreJsModule!.InvokeVoidAsync("registerGeoBlazorObject",
                        CancellationTokenSource.Token, component.JsComponentReference, component.Id);
                }

                ModifiedParameters[propertyName] = component;

                return instance;
            }

            // non MapComponent, return value from JS
            if (typeof(T).IsValueType)
            {
                object? objectResult = await CoreJsModule!.InvokeAsync<object?>("getProperty",
                    CancellationTokenSource.Token, JsComponentReference, propertyName.ToLowerFirstChar());

                if (objectResult is JsonElement jsonResult)
                {
                    if (typeof(T) == typeof(bool?))
                    {
                        instance = (T)(object)jsonResult.GetBoolean();
                    }
                    else if (typeof(T) == typeof(int?))
                    {
                        instance = (T)(object)jsonResult.GetInt32();
                    }
                    else if (typeof(T) == typeof(long?))
                    {
                        instance = (T)(object)jsonResult.GetInt64();
                    }
                    else if (typeof(T) == typeof(double?))
                    {
                        instance = (T)(object)jsonResult.GetDouble();
                    }
                    else if (typeof(T) == typeof(DateTime?))
                    {
                        instance = (T)(object)jsonResult.GetDateTime();
                    }
                    else
                    {
                        instance = (T)(object)jsonResult.GetString()!;
                    }
                }
                else
                {
                    instance = objectResult is null ? default : (T)objectResult;
                }
            }
            else
            {
                instance = await CoreJsModule!.InvokeAsync<T?>("getProperty",
                    CancellationTokenSource.Token, JsComponentReference, propertyName.ToLowerFirstChar());
            }

            prop.SetValue(this, instance);
            ModifiedParameters[propertyName] = instance;

            return instance;
        }
        catch (TaskCanceledException)
        {
            // do nothing, task was cancelled
            return currentValue;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error calling GetProperty for property {propertyName} on component {MapComponentType.Name}: {ex}");

            return currentValue;
        }
    }

    /// <summary>
    ///     Asynchronously retrieve the current value of the Layer property.
    /// </summary>
    [CodeGenerationIgnore]
    public virtual async Task<ILayer?> GetLayer()
    {
        if (CoreJsModule is null)
        {
            return Layer;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return Layer;
        }

        ILayer? result =
            await JsComponentReference.InvokeAsync<ILayer?>("getLayer", CancellationTokenSource.Token);

        if (result is not null)
        {
            if (Layer is not null && result is MapComponent { IdAssigned: false })
            {
                result.Id = Layer.Id;
            }

            result.UpdateGeoBlazorReferences(CoreJsModule!, View, this, Layer);

#pragma warning disable BL0005
            Layer = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(Layer)] = Layer;
        }

        return Layer;
    }

    /// <summary>
    ///    Asynchronously set the value of the Layer property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    public virtual async Task SetLayer(ILayer? value)
    {
        if (value is not null)
        {
            value.UpdateGeoBlazorReferences(CoreJsModule!, View, this, Layer);
        }

#pragma warning disable BL0005
        Layer = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Layer)] = value;

        if (CoreJsModule is null)
        {
            return;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return;
        }

        await CoreJsModule.InvokeVoidAsync("setLayer",
            CancellationTokenSource.Token, JsComponentReference, value);
    }

    /// <summary>
    ///     Called from <see cref="MapComponent.OnInitializedAsync" /> to "Register" the current component with its parent.
    /// </summary>
    /// <param name="child">
    ///     The calling, child component to register
    /// </param>
    /// <exception cref="InvalidChildElementException">
    ///     Throws if the current child is not a valid sub-component to the parent.
    /// </exception>
    /// <remarks>
    ///     This method is an implementation detail and should not be called directly by consumers. In future versions, this may be changed to an internal method. If you see no other way to register a child component, please open an issue on GitHub.
    /// </remarks>
    [CodeGenerationIgnore]
    public virtual Task RegisterChildComponent(MapComponent child)
    {
        throw new InvalidChildElementException(MapComponentType.Name, child.MapComponentType.Name);
    }

    /// <summary>
    ///     Undoes the "Registration" of a child with its parent.
    /// </summary>
    /// <param name="child">
    ///     The child to unregister
    /// </param>
    /// <remarks>
    ///     This method is an implementation detail and should not be called directly by consumers. In future versions, this may be changed to an internal method.
    /// </remarks>
    [CodeGenerationIgnore]
    public virtual Task UnregisterChildComponent(MapComponent child)
    {
        throw new InvalidChildElementException(MapComponentType.Name, child.GetType().Name);
    }

    /// <summary>
    ///     Provides a way to externally call `StateHasChanged` on the component.
    /// </summary>
    public virtual ValueTask Refresh()
    {
        UpdateState();

        return ValueTask.CompletedTask;
    }

    /// <summary>
    ///     Toggles the visibility of the component.
    /// </summary>
    /// <param name="visible">
    ///     The new value to set for visibility of the component.
    /// </param>
    public async Task SetVisibility(bool visible)
    {
        await CoreJsModule!.InvokeVoidAsync("setVisibility", CancellationTokenSource.Token, Id, visible);
        ModifiedParameters[nameof(Visible)] = visible;
        Visible = visible;
    }

    /// <summary>
    ///     Toggles the visibility of the component.
    /// </summary>
    /// <param name="visible">
    ///     The new value to set for visibility of the component.
    /// </param>
    public Task SetVisible(bool visible)
    {
        return SetVisibility(visible);
    }

    /// <summary>
    ///     Retrieves the current value of the <see cref="Visible" /> property.
    /// </summary>
    public async Task<bool?> GetVisible()
    {
        if (CoreJsModule is null) return Visible;

        JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference>("getJsComponent",
            CancellationTokenSource.Token, Id);

        if (JsComponentReference is null) return Visible;

        bool? result = await CoreJsModule.InvokeAsync<bool?>("getProperty",
            CancellationTokenSource.Token, JsComponentReference, "visible");

        if (result is not null)
        {
#pragma warning disable BL0005
            Visible = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(Visible)] = Visible;
        }

        return Visible;
    }

    /// <summary>
    ///     For internal use, registration from JavaScript.
    /// </summary>
    [JSInvokable]
    public virtual async ValueTask<MapComponent?> OnJsComponentCreated(IJSObjectReference jsComponentReference,
        IJSStreamReference jsonStreamReference)
    {
        MapComponent? instantiatedComponent = null;

        if (IsDisposed)
        {
            // DisposeAsync has already released this component's handle, so a late one is released here instead of
            // being stored on a component nothing will dispose again.
            await UnwindLateReadbackAsync(jsonStreamReference);
            await jsComponentReference.DisposeAsync();

            return null;
        }

        JsComponentReference = jsComponentReference;

        try
        {
            if (await jsonStreamReference.ReadJsStreamReferenceAsJSON(MapComponentType, View?.QueryResultsMaxSizeLimit)
                is MapComponent deserialized)
            {
                // A build that finishes after this component was disposed still minted and registered ids for the
                // objects it read back, and DisposeAsync has already unwound everything it knew about. A lazily
                // loaded widget element widens that window, so the late readback unwinds its own.
                if (IsDisposed)
                {
                    await UnwindLateReadbackAsync(deserialized);

                    return null;
                }

                instantiatedComponent = deserialized;
                CopyProperties(instantiatedComponent);
                await RetainReadbackRegistrationsAsync();
            }

            // we can't serialize the already-serialized sourceJSON, so we call this separately
            if (MapComponentType.GetMethod("GetSourceJSON") is { } getSourceJSONMethod)
            {
                getSourceJSONMethod.Invoke(this, []);
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error deserializing instantiated component of type {MapComponentType}: {ex}");
        }

        return instantiatedComponent;
    }

    /// <inheritdoc />
    public override async Task SetParametersAsync(ParameterView parameters)
    {
        IReadOnlyDictionary<string, object?> dictionary = parameters.ToDictionary();

        // Assign the cascaded View BEFORE base.SetParametersAsync. base.SetParametersAsync runs
        // OnInitializedAsync and renders this component's ChildContent; during that render, Layer
        // children call Parent.RegisterChildComponent, which dereferences Map.View. If View is not
        // set until after the await (as it was previously), that registration throws a NullReferenceException.
        // Cast to the base View type (not MapView) so SceneView-hosted maps are covered too.
        if (dictionary.TryGetValue(nameof(CascadingView), out object? view)
            && view is View cascadingView)
        {
            View = cascadingView;
        }

        await base.SetParametersAsync(parameters);

        foreach (KeyValuePair<string, object?> kvp in ModifiedParameters)
        {
            try
            {
                MapComponentType.GetProperty(kvp.Key)?.SetValue(this, kvp.Value);
            }
            catch
            {
                // user set a value in `SetProperty` that doesn't match a known property
                // don't log this
            }
        }
    }

    // Layer implements ILoadErrorSource, so the generated registration on Map would file every layer under
    // LoadErrorSources and report it handled. A Map must add its layers through RegisterChildComponent instead.
    /// <summary>
    ///     The root that renders the element this component sits in: the legacy <see cref="View" />, or the top-level
    ///     <see cref="Map" /> that has no View of its own.
    /// </summary>
    internal MapRenderRoot? OwningRoot =>
        View ?? Parent?.OwningRoot ?? (this is MapRenderRoot { RendersMap: true } root ? root : null);

    private bool IsLayerOfMap => this is Layer && Parent is Map;

    /// <summary>
    ///     Register a child component that was created with a source generator.
    /// </summary>
    protected virtual ValueTask<bool> RegisterGeneratedChildComponent(IMapComponent child)
    {
        return ValueTask.FromResult(false);
    }

    /// <summary>
    ///     Unregister a child component that was created with a source generator.
    /// </summary>
    protected virtual ValueTask<bool> UnregisterGeneratedChildComponent(IMapComponent child)
    {
        return ValueTask.FromResult(false);
    }

    /// <inheritdoc />
    protected override async Task OnInitializedAsync()
    {
        await base.OnInitializedAsync();

        if (Parent is not null && !_registered)
        {
            if (IsLayerOfMap || !await Parent.RegisterGeneratedChildComponent(this))
            {
                await Parent.RegisterChildComponent(this);
            }

            if (Parent is Layer layer)
            {
                Layer = layer;
            }
            else
            {
                Layer ??= Parent.Layer;
            }

            View ??= Parent.View;
            _registered = true;
        }
    }

    /// <inheritdoc />
    protected override void OnParametersSet()
    {
        base.OnParametersSet();
        LayerId ??= Layer?.Id;
        Layer ??= Parent?.Layer;
        View ??= Parent?.View;
        CoreJsModule ??= Parent?.CoreJsModule;
    }

    /// <inheritdoc />
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        await base.OnAfterRenderAsync(firstRender);

        if (firstRender || CoreJsModule is null)
        {
            CoreJsModule ??= await JsModuleManager!.GetCoreJsModule(JsRuntime!, CancellationToken.None);
            AbortManager ??= new AbortManager(CoreJsModule);
        }

        IsRenderedBlazorComponent = true;
    }

    /// <summary>
    ///     Tells the <see cref="View" /> to completely re-render.
    /// </summary>
    /// <param name="forceRender">
    ///     Optional parameter, if set, will re-render even if other logic says it is not needed.
    /// </param>
    protected virtual async Task RenderView(bool forceRender = false)
    {
        if (Parent is not null)
        {
            await Parent.RenderView(forceRender);
        }
    }

    /// <summary>
    ///     Retrieves the reflected public and private instance properties of the current type.
    ///     Returns a fresh array so callers do not share the cached instance.
    /// </summary>
    protected internal PropertyInfo[] GetPropertyInfos()
    {
        return [.. GetCachedPropertyInfos(MapComponentType)];
    }

    /// <summary>
    ///     Returns the shared per-type property cache for this component's type. Callers must not mutate it.
    /// </summary>
    private PropertyInfo[] GetCachedPropertyInfos()
    {
        return GetCachedPropertyInfos(MapComponentType);
    }

    private static PropertyInfo[] GetCachedPropertyInfos(Type type)
    {
        return propertyInfosCache.GetOrAdd(type, static t =>
            t.GetProperties(BindingFlags.Public | BindingFlags.NonPublic
                    | BindingFlags.Instance)
                .Where(p => p.SetMethod is not null
                    && p.DeclaringType?.Namespace?.StartsWith("dymaptic.GeoBlazor") == true
                    && !excludedProps.Contains(p.Name)
                    && p.GetCustomAttribute<InjectAttribute>() is null)
                .ToArray());
    }

    internal void CopyProperties(MapComponent deserializedComponent)
    {
        CopyPropertiesCore(deserializedComponent, skipConsumerDeclaredComponents: false);
    }

    /// <summary>
    ///     Copies service metadata from a load read-back. Scalar and service-derived properties follow the normal
    ///     read-back merge, while component-valued properties the consumer can declare (renderers, dimensional
    ///     definitions, and other styling or state components) are left as the page declared them. Their read-back
    ///     registrations are still recorded so disposal unwinds them.
    /// </summary>
    internal void CopyLoadMetadataProperties(MapComponent deserializedComponent)
    {
        CopyPropertiesCore(deserializedComponent, skipConsumerDeclaredComponents: true);
    }

    /// <summary>
    ///     Copies one named property using the normal read-back merge rules, so a layer can opt a
    ///     consumer-settable service metadata property into its load read-back.
    /// </summary>
    internal void CopyReadbackProperty(MapComponent deserializedComponent, string propertyName)
    {
        _props ??= GetCachedPropertyInfos();
        PropertyInfo? prop = _props.FirstOrDefault(p => p.Name == propertyName);

        if (prop?.SetMethod is null
            || IsDisposed
            || !prop.DeclaringType!.IsInstanceOfType(deserializedComponent))
        {
            return;
        }

        CopyProperty(prop, deserializedComponent);
    }

    private static bool IsComponentProperty(PropertyInfo prop)
    {
        Type propertyType = Nullable.GetUnderlyingType(prop.PropertyType) ?? prop.PropertyType;

        if (typeof(IMapComponent).IsAssignableFrom(propertyType))
        {
            return true;
        }

        Type? elementType = propertyType.IsArray
            ? propertyType.GetElementType()
            : propertyType.IsGenericType ? propertyType.GenericTypeArguments[0] : null;

        return elementType is not null && typeof(IMapComponent).IsAssignableFrom(elementType);
    }

    private void RecordSkippedReadbackChildren(PropertyInfo prop, MapComponent deserializedComponent)
    {
        object? newValue = prop.GetValue(deserializedComponent);

        if (newValue is MapComponent component)
        {
            RecordReadbackChild(component);
            return;
        }

        if (newValue is not IEnumerable items)
        {
            return;
        }

        foreach (object? item in items)
        {
            if (item is MapComponent child)
            {
                RecordReadbackChild(child);
            }
        }
    }

    private void CopyPropertiesCore(MapComponent deserializedComponent, bool skipConsumerDeclaredComponents)
    {
        _props ??= GetCachedPropertyInfos();

        foreach (PropertyInfo prop in _props.Where(p => p.SetMethod is not null))
        {
            if (IsDisposed)
            {
                return;
            }

            if (prop.Name == nameof(CoreJsModule)
                || prop.Name == nameof(Layer)
                || prop.Name == nameof(View)
                || prop.PropertyType == typeof(EventCallback)
                || (prop.PropertyType.IsGenericType
                    && prop.PropertyType.GetGenericTypeDefinition() == typeof(EventCallback<>)))
            {
                continue;
            }

            // A V4 shim is merged from an instance of its V5 base type, which lacks any forwarding property
            // declared on the shim itself. Those forwarders alias V5 properties that are copied anyway.
            if (!prop.DeclaringType!.IsInstanceOfType(deserializedComponent))
            {
                continue;
            }

            if (skipConsumerDeclaredComponents && prop.SetMethod!.IsPublic && IsComponentProperty(prop))
            {
                RecordSkippedReadbackChildren(prop, deserializedComponent);
                continue;
            }

            CopyProperty(prop, deserializedComponent);
        }
    }

    private void CopyProperty(PropertyInfo prop, MapComponent deserializedComponent)
    {
        object? newValue = prop.GetValue(deserializedComponent);

        if (newValue is null)
        {
            return;
        }

        object? currentValue = prop.GetValue(this);

        if (currentValue is not null
            && (currentValue is not IEnumerable collection || collection.Cast<object>().Any())
            && currentValue is not MapComponent)
        {
            // don't overwrite existing values and non-empty collections
            return;
        }

        // Merge into the existing instance when it is the deserialized type or derives from it, so a consumer's
        // V4 shim (or other subclass) keeps its reference after a JavaScript round trip.
        if (currentValue is MapComponent currentPropComponent && newValue.GetType().IsInstanceOfType(currentValue))
        {
            if (!ReferenceEquals(currentPropComponent, newValue))
            {
                currentPropComponent.UpdateGeoBlazorReferences(CoreJsModule!, View, this, Layer);
                currentPropComponent.CopyProperties((MapComponent)newValue);
            }

            // A later readback of the same property registers its own id for the object before this merge throws that
            // object away, so its registration still needs unwinding here.
            RecordReadbackChild((MapComponent)newValue);
        }
        else
        {
            if (newValue is MapComponent newComponent)
            {
                newComponent.UpdateGeoBlazorReferences(CoreJsModule!, View, this, Layer);
                RecordReadbackChild(newComponent);
            }

            if (prop.PropertyType.IsArray)
            {
                Type elementType = prop.PropertyType.GetElementType()!;

                if (elementType.IsAssignableTo(typeof(MapComponent)))
                {
                    foreach (MapComponent? item in (Array)newValue)
                    {
                        item?.UpdateGeoBlazorReferences(CoreJsModule!, View, this, Layer);
                    }
                }
            }
            else if (prop.PropertyType.IsGenericType)
            {
                Type genericType = prop.PropertyType.GenericTypeArguments[0];

                if (genericType.IsAssignableTo(typeof(MapComponent))
                    && newValue is IEnumerable itemCollection)
                {
                    foreach (MapComponent? item in itemCollection)
                    {
                        item?.UpdateGeoBlazorReferences(CoreJsModule!, View, this, Layer);
                    }
                }
            }

            prop.SetValue(this, newValue);
        }

        if (prop.GetCustomAttribute<ParameterAttribute>() is { })
        {
            // find matching callback parameter
            PropertyInfo? callbackProp = _props!.FirstOrDefault(cp =>
                cp.Name == $"{prop.Name}Changed" &&
                (cp.PropertyType.IsAssignableTo(typeof(EventCallback))
                    || (cp.PropertyType.IsGenericType &&
                        cp.PropertyType.GetGenericTypeDefinition() == typeof(EventCallback<>))));

            if (callbackProp is not null)
            {
                // invoke the callback to notify of the changed value
                if (callbackProp.GetValue(this) is EventCallback eventCallback)
                {
                    try
                    {
                        _ = eventCallback.InvokeAsync(newValue);
                    }
                    catch (Exception ex)
                    {
                        Console.Error.WriteLine($"Error invoking parameter changed callback for parameter {prop.Name} on type {MapComponentType.Name}: {ex}");
                    }
                }
                else
                {
                    object? callbackValue = callbackProp.GetValue(this);

                    // find an InvokeAsync method with exactly one parameter
                    MethodInfo? invokeAsync = callbackProp.PropertyType
                        .GetMethods(BindingFlags.Instance | BindingFlags.Public)
                        .FirstOrDefault(m => m.Name == "InvokeAsync" && m.GetParameters().Length == 1);

                    if (invokeAsync is not null)
                    {
                        try
                        {
                            _ = invokeAsync.Invoke(callbackValue, [newValue]);
                        }
                        catch (Exception ex)
                        {
                            Console.Error.WriteLine($"Error invoking parameter changed callback for parameter {prop.Name} on type {MapComponentType.Name}: {ex}");
                        }
                    }
                }
            }
        }
    }

    /// <summary>
    ///     For internal use only. Populates necessary references to JS-deserialized child components.
    /// </summary>
    /// <param name="coreJsModule">
    ///     The core JavaScript module reference.
    /// </param>
    /// <param name="view">
    ///     The View instance that this sublayer is associated with.
    /// </param>
    /// <param name="parent">
    ///     The parent of this component.
    /// </param>
    /// <param name="layer">
    ///     The referenced Layer that applies to this component. Does not apply to all components.
    /// </param>
    /// <param name="depth">
    ///     The depth of properties to copy
    /// </param>
    /// <param name="visited">
    ///     Previously updated parent components
    /// </param>
    public virtual void UpdateGeoBlazorReferences(IJSObjectReference coreJsModule,
        View? view, IMapComponent? parent, ILayer? layer = null, int depth = 0, HashSet<object>? visited = null)
    {
        visited ??= [];

        if (!visited.Add(this) || depth >= 10)
        {
            return;
        }

        CoreJsModule ??= coreJsModule;

        if (AbortManager is null || AbortManager.Disposed)
        {
            AbortManager = new AbortManager(CoreJsModule);
        }

        // don't give view and parent to views
        if (!MapComponentType.IsAssignableTo(typeof(View)))
        {
            if (view is not null && View is null)
            {
                View = view;
            }

            if (parent is MapComponent parentComponent
                && Parent is null
                // don't set the View as a Parent on a widget, this is either done via the markup,
                // or is incorrect if the widget was external
                && (this is not Widget || parent is not Views.View))
            {
                Parent = parentComponent;
            }
        }

        // a layer wiring up its own JS-returned children is the layer for those children
        if (layer is null && parent is ILayer parentLayer)
        {
            layer = parentLayer;
        }

        if (layer is not null && Layer is null)
        {
            Layer = layer;
        }

        LayerId ??= Layer?.Id;

        if (MapComponentType.IsAssignableTo(typeof(ILayer)))
        {
            // set the layer for the child components
            layer = (ILayer)this;
        }

        _props ??= GetCachedPropertyInfos();

        foreach (PropertyInfo prop in _props)
        {
            if (prop.SetMethod is null
                || _circularMapComponents.Contains(prop.Name)
                || _circularMapComponents.Contains(prop.PropertyType.Name)
                || (prop.PropertyType.IsGenericType
                    && _circularMapComponents.Any(c => prop.PropertyType
                        .GetGenericTypeDefinition()
                        .Name.StartsWith(c))))
            {
                continue;
            }

            object? value = prop.GetValue(this);

            if (value is null)
            {
                continue;
            }

            if (value is IInteractiveRecord record)
            {
                record.CoreJsModule ??= CoreJsModule;

                if (record.AbortManager is null || record.AbortManager.Disposed)
                {
                    record.AbortManager = new AbortManager(CoreJsModule);
                }
            }
            else if (value is MapComponent propComponent)
            {
                propComponent.UpdateGeoBlazorReferences(CoreJsModule, view,
                    this, layer, depth + 1, visited);
            }
            else if (prop.PropertyType.IsArray || prop.PropertyType.IsGenericType)
            {
                Type elementType = prop.PropertyType.IsArray
                    ? prop.PropertyType.GetElementType()!
                    : prop.PropertyType.GenericTypeArguments[0];

                if (elementType.IsAssignableTo(typeof(IInteractiveRecord)))
                {
                    foreach (IInteractiveRecord item in (IEnumerable)value)
                    {
                        item.CoreJsModule ??= CoreJsModule;

                        if (item.AbortManager is null || item.AbortManager.Disposed)
                        {
                            item.AbortManager = new AbortManager(CoreJsModule);
                        }
                    }
                }
                else if (elementType.IsAssignableTo(typeof(MapComponent))
                    && value is IEnumerable itemCollection)
                {
                    foreach (MapComponent? item in itemCollection)
                    {
                        item?.UpdateGeoBlazorReferences(CoreJsModule, view,
                            this, layer, depth + 1, visited);
                    }
                }
            }
        }
    }

    /// <summary>
    ///     For internal use in JavaScript, to get the Layer associated with this component, if applicable.
    /// </summary>
    [JSInvokable]
    public Layer? GetLayerForJs()
    {
        return Layer as Layer;
    }

    private static readonly string[] excludedProps =
    [
        nameof(ChildContent),
        nameof(DotNetComponentReference),
        nameof(IsDisposed)
    ];

    private static readonly ConcurrentDictionary<Type, PropertyInfo[]> propertyInfosCache = new();

    private readonly Dictionary<string, (Delegate Handler, IJSObjectReference JsObjRef)> _watchers = new();
    private readonly Dictionary<string, (Delegate Handler, IJSObjectReference JsObjRef)> _listeners = new();
    private readonly Dictionary<string, (Delegate Handler, IJSObjectReference JsObjRef)> _waiters = new();

    /// <summary>
    ///     Ids JavaScript registered for the components a readback created for this one. See
    ///     <see cref="RecordReadbackChild" />. Only the ids are kept: the components themselves are values on this
    ///     component, and holding them would keep their own reference graphs alive for the life of the circuit.
    /// </summary>
    private readonly HashSet<Guid> _readbackChildIds = [];

    /// <summary>
    ///     Ids in <see cref="_readbackChildIds" /> that have not yet been reported to JavaScript as held by this
    ///     component. See <see cref="RetainReadbackRegistrationsAsync" />.
    /// </summary>
    private readonly HashSet<Guid> _pendingReadbackRetentions = [];

    // The backing field for Id. Id's setter also sets IdAssigned, the flag the generated getters read.
    private Guid _id = Guid.NewGuid();

    /// <summary>
    ///     Components to skip in <see cref="UpdateGeoBlazorReferences"/> so as not to create never-ending loops
    /// </summary>
    private readonly string[] _circularMapComponents =
    [
        nameof(View),
        nameof(View),
        nameof(SceneView),
        nameof(Parent),
        nameof(Layer),
        nameof(DotNetComponentReference),
        nameof(JsComponentReference),
        nameof(EventCallback),
        nameof(Basemap),
        nameof(Extent),
        nameof(Extent.Center),
        nameof(Portal)
    ];

    /// <summary>
    ///     Records the ids JavaScript registered for the components a readback created for this component, and for the
    ///     components those hold.
    /// </summary>
    /// <remarks>
    ///     Such a component arrives as a property value of the component being read back - a widget's view model, for
    ///     example - rather than as a rendered child, so nothing disposes it and nothing removes the registration
    ///     JavaScript made for it. That registration is not inert: a widget's view model is a map-components binder
    ///     proxy that throws on every property read once its widget is gone, and <c>lookupGeoBlazorId</c> reads
    ///     <c>uid</c> off every registered object on every lookup, so one toggle leaves a console TypeError behind for
    ///     the rest of the page. <see cref="DisposeAsync" /> unwinds these registrations.
    ///     <para>
    ///         The walk follows scalar properties only, the same shape <see cref="UpdateGeoBlazorReferences" /> follows,
    ///         and skips the references <see cref="_circularMapComponents" /> names because they point back at the
    ///         objects that own this component rather than at children read back with it.
    ///     </para>
    /// </remarks>
    private void RecordReadbackChild(MapComponent child, HashSet<MapComponent>? visited = null)
    {
        visited ??= [];

        if (!visited.Add(child) || !_readbackChildIds.Add(child.Id))
        {
            return;
        }

        _pendingReadbackRetentions.Add(child.Id);
        RecordReadbackChildrenOf(child, visited);
    }

    private void RecordReadbackChildrenOf(MapComponent parent, HashSet<MapComponent> visited)
    {
        parent._props ??= parent.GetCachedPropertyInfos();

        foreach (PropertyInfo property in parent._props)
        {
            if (!property.PropertyType.IsAssignableTo(typeof(MapComponent))
                || _circularMapComponents.Contains(property.Name))
            {
                continue;
            }

            if (property.GetValue(parent) is MapComponent nested)
            {
                RecordReadbackChild(nested, visited);
            }
        }
    }

    /// <summary>
    ///     Unwinds what a readback registered when it arrived after this component was disposed: the ids it minted for
    ///     the children it carries, and this component's own entry, which the readback registers again on its way here
    ///     after DisposeAsync already removed it. A disposed component is never re-added under the same id, so the own
    ///     entry cannot belong to a newer build.
    /// </summary>
    private async ValueTask UnwindLateReadbackAsync(MapComponent deserialized)
    {
        RecordReadbackChildrenOf(deserialized, [deserialized]);

        // Once removal cleared the original entry, the readback can mint a fresh id for the widget itself; that id is
        // only unwound if it was minted, so recording it cannot touch an id another component registered.
        if (deserialized.Id != Id)
        {
            _readbackChildIds.Add(deserialized.Id);
        }

        try
        {
            await UnwindReadbackRegistrationsAsync();

            if (CoreJsModule is not null)
            {
                await CoreJsModule.InvokeVoidAsync("unwindMapComponentRegistrations", Id.ToString());
            }
        }
        catch (JSDisconnectedException)
        {
            // lost connection (page navigation): nothing is left to unwind
        }
    }

    /// <summary>
    ///     Reads a readback that arrived after this component was disposed only to unwind what it registered.
    /// </summary>
    private async ValueTask UnwindLateReadbackAsync(IJSStreamReference jsonStreamReference)
    {
        try
        {
            if (await jsonStreamReference.ReadJsStreamReferenceAsJSON(MapComponentType, View?.QueryResultsMaxSizeLimit)
                is MapComponent deserialized)
            {
                await UnwindLateReadbackAsync(deserialized);
            }
        }
        catch (JSDisconnectedException)
        {
            // lost connection (page navigation): nothing is left to unwind
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error reading a late readback of type {MapComponentType}: {ex}");
        }
    }

    /// <summary>
    ///     Tells JavaScript that this component holds the readback ids it has recorded since the last call. A read-back
    ///     object can be shared by several live components, so JavaScript counts holders and unwinds an id only when
    ///     its last holder releases it.
    /// </summary>
    internal async ValueTask RetainReadbackRegistrationsAsync()
    {
        if (CoreJsModule is null || _pendingReadbackRetentions.Count == 0)
        {
            return;
        }

        string[] childIds = _pendingReadbackRetentions.Select(id => id.ToString()).ToArray();
        _pendingReadbackRetentions.Clear();

        try
        {
            // Wrapped in an array literal, not passed directly: InvokeVoidAsync takes a params object?[], so a
            // string[] argument would be spread into its elements and arrive in JavaScript as a single id.
            await CoreJsModule.InvokeVoidAsync("retainReadbackRegistrations",
                new object?[] { Id.ToString(), childIds });
        }
        catch (JSDisconnectedException)
        {
            // lost connection (page navigation): nothing is left to retain
        }
    }

    /// <summary>
    ///     Removes the JavaScript registrations of the objects this component's readback created. It destroys nothing:
    ///     the objects belong to the component they were read from, which is being torn down.
    /// </summary>
    /// <remarks>
    ///     The filter used to catch a disconnected circuit lives in <see cref="DisposeAsync" />, which wraps this call,
    ///     so the only thing left to do here is forget the ids whatever the outcome.
    /// </remarks>
    private async ValueTask UnwindReadbackRegistrationsAsync()
    {
        if (CoreJsModule is null || _readbackChildIds.Count == 0)
        {
            return;
        }

        try
        {
            // Wrapped in an array literal, not passed directly: InvokeVoidAsync takes a params object?[], so a
            // string[] argument would be spread into its elements and arrive in JavaScript as a single id.
            await CoreJsModule.InvokeVoidAsync("unwindReadbackRegistrations",
                new object?[] { _readbackChildIds.Select(id => id.ToString()).ToArray(), Id.ToString() });
        }
        finally
        {
            _readbackChildIds.Clear();
            _pendingReadbackRetentions.Clear();
        }
    }

    /// <summary>
    ///     Properties that were modified in code, and should no longer be set via markup, but instead set to the value here.
    /// </summary>
    protected internal readonly Dictionary<string, object?> ModifiedParameters = new();

    /// <summary>
    ///     Reflection-based properties of the component.
    /// </summary>
    private PropertyInfo[]? _props;

    /// <summary>
    ///     Identifies whether this component has been checked for valid and required properties/children.
    /// </summary>
    private bool _isValidated;

    /// <summary>
    ///     The previous parameters that were set in the component.
    /// </summary>
    protected internal Dictionary<string, object?>? PreviousParameters;

    /// <summary>
    ///     Creates a cancellation token to control external calls
    /// </summary>
    protected internal CancellationTokenSource CancellationTokenSource = new();

    /// <summary>
    ///     Combines the component's internal token with one supplied by the caller, so a JS call is canceled by
    ///     either. Replaces the internal source first if it was already canceled, so a prior cancellation does
    ///     not poison later calls. The caller owns the result and must dispose it.
    /// </summary>
    protected internal CancellationTokenSource LinkCancellation(CancellationToken cancellationToken)
    {
        if (CancellationTokenSource.Token.IsCancellationRequested)
        {
            CancellationTokenSource = new CancellationTokenSource();
        }

        return CancellationTokenSource.CreateLinkedTokenSource(CancellationTokenSource.Token, cancellationToken);
    }


    #region Events

    /// <summary>
    ///     Tracks any properties accessed in the <c>watchExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="watchExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when there are changes.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding watchers to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>watchExpression</code>
    /// </remarks>

    // ReSharper disable once UnusedMethodReturnValue.Global
    public Task AddReactiveWatcher<T>(string watchExpression, Func<T, Task> handler)
    {
        return AddReactiveWatcherImplementation(watchExpression, handler, null, false, false);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>watchExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="watchExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when there are changes.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>watchExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding watchers to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>watchExpression</code>
    /// </remarks>
    public Task AddReactiveWatcher<T>(string watchExpression, Func<T, Task> handler, string? targetName)
    {
        return AddReactiveWatcherImplementation(watchExpression, handler, targetName, false, false);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>watchExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="watchExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when there are changes.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>watchExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding watchers to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>watchExpression</code>
    /// </remarks>
    public Task AddReactiveWatcher<T>(string watchExpression, Func<T, Task> handler, string? targetName, bool once)
    {
        return AddReactiveWatcherImplementation(watchExpression, handler, targetName, once, false);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>watchExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="watchExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when there are changes.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>watchExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once.
    /// </param>
    /// <param name="initial">
    ///     Whether to fire the callback immediately after initialization, if the necessary conditions are met.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding watchers to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>watchExpression</code>
    /// </remarks>
    public Task AddReactiveWatcher<T>(string watchExpression, Func<T, Task> handler, string? targetName, bool once,
        bool initial)
    {
        return AddReactiveWatcherImplementation(watchExpression, handler, targetName, once, initial);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>watchExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="watchExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when there are changes.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding watchers to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>watchExpression</code>
    /// </remarks>
    public Task AddReactiveWatcher<T>(string watchExpression, Action<T> handler)
    {
        return AddReactiveWatcherImplementation(watchExpression, handler, null, false, false);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>watchExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="watchExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when there are changes.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>watchExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding watchers to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>watchExpression</code>
    /// </remarks>
    public Task AddReactiveWatcher<T>(string watchExpression, Action<T> handler, string? targetName)
    {
        return AddReactiveWatcherImplementation(watchExpression, handler, targetName, false, false);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>watchExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="watchExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when there are changes.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>watchExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding watchers to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>watchExpression</code>
    /// </remarks>
    public Task AddReactiveWatcher<T>(string watchExpression, Action<T> handler, string? targetName, bool once)
    {
        return AddReactiveWatcherImplementation(watchExpression, handler, targetName, once, false);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>watchExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="watchExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when there are changes.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>watchExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once.
    /// </param>
    /// <param name="initial">
    ///     Whether to fire the callback immediately after initialization, if the necessary conditions are met.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding watchers to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>watchExpression</code>
    /// </remarks>
    public Task AddReactiveWatcher<T>(string watchExpression, Action<T> handler, string? targetName, bool once,
        bool initial)
    {
        return AddReactiveWatcherImplementation(watchExpression, handler, targetName, once, initial);
    }

    /// <inheritdoc />
    protected override bool ShouldRender()
    {
        return AllowRender;
    }

    /// <summary>
    ///     Updates the state of the component, but only if it was added in normal Blazor Markup.
    /// </summary>
    protected void UpdateState()
    {
        if (IsRenderedBlazorComponent)
        {
            InvokeAsync(StateHasChanged);
        }
    }

    /// <summary>
    ///     Whether to allow the component to render on the next cycle.
    /// </summary>
    public bool AllowRender = true;

    /// <summary>
    ///     Determines whether the component was added as a markup Blazor component or programmatically.
    /// </summary>
    protected internal bool IsRenderedBlazorComponent;
    private bool _registered;

    private async Task AddReactiveWatcherImplementation(string watchExpression, Delegate handler, string? targetName,
        bool once, bool initial)
    {
        string typeName = MapComponentType.Name;
        targetName ??= typeName.Contains("View") ? "view" : typeName.ToLowerFirstChar();

        if (!watchExpression.Contains(targetName))
        {
            throw new UnMatchedTargetNameException(targetName, watchExpression);
        }

        // Same rule as AddReactiveListenerImplementation: one tracker per expression, so a second
        // registration replaces the first rather than leaving an orphan that calls the same handler.
        await RemoveListenerIfRegistered(_watchers, watchExpression);

        IJSObjectReference? jsRef =
            await CoreJsModule!.InvokeAsync<IJSObjectReference?>("addReactiveWatcher", Id,
                targetName, watchExpression, once, initial, DotNetComponentReference);

        if (jsRef != null)
        {
            _watchers[watchExpression] = (handler, jsRef);
        }
    }

    /// <summary>
    ///     Removes the tracker on a particular expression.
    /// </summary>
    /// <param name="watchExpression">
    ///     The expression to stop tracking.
    /// </param>
    public async Task RemoveReactiveWatcher(string watchExpression)
    {
        if (_watchers.ContainsKey(watchExpression))
        {
            IJSObjectReference jsRef = _watchers[watchExpression].JsObjRef;
            await jsRef.InvokeVoidAsync("remove");
            _watchers.Remove(watchExpression);
        }
    }

#pragma warning disable CS1574, CS0419
    /// <summary>
    ///     JS-Invokable method that is triggered by the reactiveUtils watchers. This method will dynamically trigger handlers passed to <see cref="AddReactiveWatcher" />
    /// </summary>
    /// <param name="watchExpression">
    ///     The tracked expression that was triggered.
    /// </param>
    /// <param name="jsEventArgument">
    ///     The return value of the watcher callback, as the event-argument envelope.
    /// </param>
#pragma warning restore CS1574, CS0419
    [JSInvokable]
    public async Task OnReactiveWatcherUpdate(string watchExpression, JsEventArgument? jsEventArgument)
    {
        if (IsDisposed)
        {
            return;
        }

        Delegate handler = _watchers[watchExpression].Handler;
        Type returnType = handler.Method.GetParameters()[0].ParameterType;
        object? typedValue = null;

        if (jsEventArgument is not null)
        {
            typedValue = await jsEventArgument.ReadAsync(returnType);
        }

        handler.DynamicInvoke(typedValue);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>listenExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="eventName">
    ///     The name of the event to add a listener for.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the event triggers.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    public Task AddReactiveListener<T>(string eventName, Func<T, Task> handler)
    {
        return AddReactiveListener(eventName, handler, false);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>listenExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="eventName">
    ///     The name of the event to add a listener for.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the event triggers.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once. Defaults to false.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    public Task AddReactiveListener<T>(string eventName, Func<T, Task> handler, bool once)
    {
        return AddReactiveListenerImplementation(eventName, handler, once);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>listenExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="eventName">
    ///     The name of the event to add a listener for.
    /// </param>
    /// <param name="handler">
    ///     The action to call when the event triggers.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    public Task AddReactiveListener<T>(string eventName, Action<T> handler)
    {
        return AddReactiveListener(eventName, handler, false);
    }

    /// <summary>
    ///     Tracks any properties accessed in the <c>listenExpression</c> and calls the callback when any of them change.
    /// </summary>
    /// <param name="eventName">
    ///     The name of the event to add a listener for.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the event triggers.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once. Defaults to false.
    /// </param>
    /// <typeparam name="T">
    ///     The type of return value to expect in the handler.
    /// </typeparam>
    public Task AddReactiveListener<T>(string eventName, Action<T> handler, bool once)
    {
        return AddReactiveListenerImplementation(eventName, handler, once);
    }

    private async Task AddReactiveListenerImplementation(string eventName, Delegate handler, bool once)
    {
        // _listeners holds one listener per event name, and a handler attached from OnViewRendered is added
        // again on every render settle. Registering the same event must therefore replace the earlier
        // listener: an orphaned one keeps its own dotNetRef and invokes the same .NET handler, so the handler
        // ran once per registration instead of once per event.
        await RemoveListenerIfRegistered(_listeners, eventName);

        IJSObjectReference? jsRef =
            await CoreJsModule!.InvokeAsync<IJSObjectReference?>("addReactiveListener", Id, eventName, once,
                DotNetComponentReference);

        if (jsRef != null)
        {
            _listeners[eventName] = (handler, jsRef);
        }
    }

    /// <summary>
    ///     Removes the JavaScript listener a dictionary holds under <paramref name="key" />, so that
    ///     re-registering the same expression replaces the listener instead of leaving the old one running.
    /// </summary>
    private static async Task RemoveListenerIfRegistered(
        Dictionary<string, (Delegate Handler, IJSObjectReference JsObjRef)> listeners, string key)
    {
        if (listeners.Remove(key, out (Delegate Handler, IJSObjectReference JsObjRef) existing))
        {
            await existing.JsObjRef.InvokeVoidAsync("remove");
        }
    }

    /// <summary>
    ///     Removes the tracker on a particular expression.
    /// </summary>
    /// <param name="eventName">
    ///     The expression to stop tracking.
    /// </param>
    public async Task RemoveReactiveListener(string eventName)
    {
        if (_listeners.ContainsKey(eventName))
        {
            IJSObjectReference jsRef = _listeners[eventName].JsObjRef;
            await jsRef.InvokeVoidAsync("remove");
            _listeners.Remove(eventName);
        }
    }

#pragma warning disable CS1574, CS0419
    /// <summary>
    ///     JS-Invokable method that is triggered by the reactiveUtils 'on' listeners. This method will dynamically trigger handlers passed to <see cref="AddReactiveListener" />
    /// </summary>
    /// <param name="eventName">
    ///     The tracked event that was triggered.
    /// </param>
    /// <param name="jsEventArgument">
    ///     The return value of the watcher callback, as the event-argument envelope.
    /// </param>
#pragma warning restore CS1574, CS0419
    [JSInvokable]
    public async Task OnReactiveListenerTriggered(string eventName, JsEventArgument? jsEventArgument)
    {
        if (IsDisposed)
        {
            return;
        }

        Delegate handler = _listeners[eventName].Handler;
        Type returnType = handler.Method.GetParameters()[0].ParameterType;
        object? typedValue = null;

        if (jsEventArgument is not null)
        {
            typedValue = await jsEventArgument.ReadAsync(returnType);
        }

        handler.DynamicInvoke(typedValue);
    }

    /// <summary>
    ///     Tracks a value in the <c>waitExpression</c> and calls the callback when it becomes <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Glossary/Truthy">truthy</a>.
    /// </summary>
    /// <param name="waitExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the value is truthy.
    /// </param>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding waiters to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>waitExpression</code>
    ///     For a web component widget such as <see cref="dymaptic.GeoBlazor.Components.Widgets.HomeWidget" />, an expression that reads
    ///     <c>visible</c> is re-evaluated only when GeoBlazor changes that widget's visibility, so keep the expression to that one term.
    /// </remarks>

    // ReSharper disable once UnusedMethodReturnValue.Global
    public Task AddReactiveWaiter(string waitExpression, Func<Task> handler)
    {
        return AddReactiveWaiterImplementation(waitExpression, handler, null, false, false);
    }

    /// <summary>
    ///     Tracks a value in the <c>waitExpression</c> and calls the callback when it becomes <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Glossary/Truthy">truthy</a>.
    /// </summary>
    /// <param name="waitExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the value is truthy.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>waitExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding waiters to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>waitExpression</code>
    ///     For a web component widget such as <see cref="dymaptic.GeoBlazor.Components.Widgets.HomeWidget" />, an expression that reads
    ///     <c>visible</c> is re-evaluated only when GeoBlazor changes that widget's visibility, so keep the expression to that one term.
    /// </remarks>
    public Task AddReactiveWaiter(string waitExpression, Func<Task> handler, string? targetName)
    {
        return AddReactiveWaiterImplementation(waitExpression, handler, targetName, false, false);
    }

    /// <summary>
    ///     Tracks a value in the <c>waitExpression</c> and calls the callback when it becomes <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Glossary/Truthy">truthy</a>.
    /// </summary>
    /// <param name="waitExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the value is truthy.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>waitExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once.
    /// </param>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding waiters to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>waitExpression</code>
    ///     For a web component widget such as <see cref="dymaptic.GeoBlazor.Components.Widgets.HomeWidget" />, an expression that reads
    ///     <c>visible</c> is re-evaluated only when GeoBlazor changes that widget's visibility, so keep the expression to that one term.
    /// </remarks>
    public Task AddReactiveWaiter(string waitExpression, Func<Task> handler, string? targetName, bool once)
    {
        return AddReactiveWaiterImplementation(waitExpression, handler, targetName, once, false);
    }

    /// <summary>
    ///     Tracks a value in the <c>waitExpression</c> and calls the callback when it becomes <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Glossary/Truthy">truthy</a>.
    /// </summary>
    /// <param name="waitExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the value is truthy.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>waitExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once.
    /// </param>
    /// <param name="initial">
    ///     Whether to fire the callback immediately after initialization, if the necessary conditions are met.
    /// </param>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding waiters to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>waitExpression</code>
    ///     For a web component widget such as <see cref="dymaptic.GeoBlazor.Components.Widgets.HomeWidget" />, an expression that reads
    ///     <c>visible</c> is re-evaluated only when GeoBlazor changes that widget's visibility, so keep the expression to that one term.
    /// </remarks>
    public Task AddReactiveWaiter(string waitExpression, Func<Task> handler, string? targetName, bool once,
        bool initial)
    {
        return AddReactiveWaiterImplementation(waitExpression, handler, targetName, once, initial);
    }

    /// <summary>
    ///     Tracks a value in the <c>waitExpression</c> and calls the callback when it becomes <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Glossary/Truthy">truthy</a>.
    /// </summary>
    /// <param name="waitExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the value is truthy.
    /// </param>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding waiters to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>waitExpression</code>
    ///     For a web component widget such as <see cref="dymaptic.GeoBlazor.Components.Widgets.HomeWidget" />, an expression that reads
    ///     <c>visible</c> is re-evaluated only when GeoBlazor changes that widget's visibility, so keep the expression to that one term.
    /// </remarks>
    public Task AddReactiveWaiter(string waitExpression, System.Action handler)
    {
        return AddReactiveWaiterImplementation(waitExpression, handler, null, false, false);
    }

    /// <summary>
    ///     Tracks a value in the <c>waitExpression</c> and calls the callback when it becomes <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Glossary/Truthy">truthy</a>.
    /// </summary>
    /// <param name="waitExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the value is truthy.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>waitExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding waiters to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>waitExpression</code>
    ///     For a web component widget such as <see cref="dymaptic.GeoBlazor.Components.Widgets.HomeWidget" />, an expression that reads
    ///     <c>visible</c> is re-evaluated only when GeoBlazor changes that widget's visibility, so keep the expression to that one term.
    /// </remarks>
    public Task AddReactiveWaiter(string waitExpression, System.Action handler, string? targetName)
    {
        return AddReactiveWaiterImplementation(waitExpression, handler, targetName, false, false);
    }

    /// <summary>
    ///     Tracks a value in the <c>waitExpression</c> and calls the callback when it becomes <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Glossary/Truthy">truthy</a>.
    /// </summary>
    /// <param name="waitExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the value is truthy.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>waitExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once.
    /// </param>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding waiters to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>waitExpression</code>
    ///     For a web component widget such as <see cref="dymaptic.GeoBlazor.Components.Widgets.HomeWidget" />, an expression that reads
    ///     <c>visible</c> is re-evaluated only when GeoBlazor changes that widget's visibility, so keep the expression to that one term.
    /// </remarks>
    public Task AddReactiveWaiter(string waitExpression, System.Action handler, string? targetName, bool once)
    {
        return AddReactiveWaiterImplementation(waitExpression, handler, targetName, once, false);
    }

    /// <summary>
    ///     Tracks a value in the <c>waitExpression</c> and calls the callback when it becomes <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Glossary/Truthy">truthy</a>.
    /// </summary>
    /// <param name="waitExpression">
    ///     Expression used to get the current value. All accessed properties will be tracked.
    /// </param>
    /// <param name="handler">
    ///     The function to call when the value is truthy.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>waitExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <param name="once">
    ///     Whether to fire the callback only once.
    /// </param>
    /// <param name="initial">
    ///     Whether to fire the callback immediately after initialization, if the necessary conditions are met.
    /// </param>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    /// <remarks>
    ///     For adding waiters to types other than <see cref="View" /> and <see cref="SceneView" />, the default <c>targetName</c> should not be relied upon. Make sure it matches the variable in your
    ///     <code>waitExpression</code>
    ///     For a web component widget such as <see cref="dymaptic.GeoBlazor.Components.Widgets.HomeWidget" />, an expression that reads
    ///     <c>visible</c> is re-evaluated only when GeoBlazor changes that widget's visibility, so keep the expression to that one term.
    /// </remarks>
    public Task AddReactiveWaiter(string waitExpression, System.Action handler, string? targetName, bool once, bool initial)
    {
        return AddReactiveWaiterImplementation(waitExpression, handler, targetName, once, initial);
    }

    private async Task AddReactiveWaiterImplementation(string waitExpression, Delegate handler, string? targetName,
        bool once, bool initial)
    {
        string typeName = MapComponentType.Name;
        targetName ??= typeName.Contains("View") ? "view" : typeName.ToLowerFirstChar();

        if (!waitExpression.Contains(targetName))
        {
            throw new UnMatchedTargetNameException(targetName, waitExpression);
        }

        // Same rule as AddReactiveListenerImplementation: one tracker per expression, so a second
        // registration replaces the first rather than leaving an orphan that calls the same handler.
        await RemoveListenerIfRegistered(_waiters, waitExpression);

        IJSObjectReference? jsRef =
            await CoreJsModule!.InvokeAsync<IJSObjectReference?>("addReactiveWaiter", Id,
                targetName, waitExpression, once, initial, DotNetComponentReference);

        if (jsRef != null)
        {
            _waiters[waitExpression] = (handler, jsRef);
        }
    }

    /// <summary>
    ///     Removes the tracker on a particular expression.
    /// </summary>
    /// <param name="waitExpression">
    ///     The expression to stop tracking.
    /// </param>
    public async Task RemoveReactiveWaiter(string waitExpression)
    {
        if (_waiters.ContainsKey(waitExpression))
        {
            IJSObjectReference jsRef = _waiters[waitExpression].JsObjRef;
            await jsRef.InvokeVoidAsync("remove");
            _waiters.Remove(waitExpression);
        }
    }

#pragma warning disable CS1574, CS0419
    /// <summary>
    ///     JS-Invokable method that is triggered by the reactiveUtils waiters. This method will dynamically trigger handlers passed to <see cref="AddReactiveWaiter" />
    /// </summary>
    /// <param name="waitExpression">
    ///     The tracked expression that was triggered.
    /// </param>
#pragma warning restore CS1574, CS0419
    [JSInvokable]
    public void OnReactiveWaiterTrue(string waitExpression)
    {
        if (IsDisposed)
        {
            return;
        }

        Delegate handler = _waiters[waitExpression].Handler;
        handler.DynamicInvoke();
    }

    /// <summary>
    ///     Tracks any properties being evaluated by the getValue function. When getValue changes, it returns a Task containing the value. This method only tracks a single change.
    /// </summary>
    /// <param name="watchExpression">
    ///     The expression to be tracked.
    /// </param>
    /// <param name="targetName">
    ///     The name of the target you are referencing in the <c>waitExpression</c>. For example, if the expression is "layer?.refresh", then the targetName should be "layer". The type of the target should also match the class on which this method was called.
    /// </param>
    /// <param name="token">
    ///     Optional Cancellation Token to abort a listener.
    /// </param>
    /// <typeparam name="T">
    ///     The expected return type.
    /// </typeparam>
    /// <returns>
    ///     Returns the value from the evaluated property when it changes.
    /// </returns>
    /// <exception cref="UnMatchedTargetNameException">
    ///     This exception is thrown when a watchExpression's target object name doesn't match the targetName parameter.
    /// </exception>
    public async Task<T> AwaitReactiveSingleWatchUpdate<T>(string watchExpression, string? targetName = null,
        CancellationToken token = new())
    {
        string typeName = MapComponentType.Name;
        targetName ??= typeName.Contains("View") ? "view" : typeName.ToLowerFirstChar();

        if (!watchExpression.Contains(targetName))
        {
            throw new UnMatchedTargetNameException(targetName, watchExpression);
        }

        return await CoreJsModule!.InvokeAsync<T>("awaitReactiveSingleWatchUpdate", token, Id, targetName,
            watchExpression);
    }

    #endregion
}