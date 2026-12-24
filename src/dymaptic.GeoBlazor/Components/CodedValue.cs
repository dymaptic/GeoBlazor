namespace dymaptic.GeoBlazor.Components;

[CodeGenerationIgnore]
public partial class CodedValue : MapComponent
{



    #region Public Properties / Blazor Parameters

    /// <summary>
    ///     The value of the code.
    /// </summary>
    [Parameter]
    [CodeGenerationIgnore]
    public AttributeValue? Code { get; set; }


    #endregion

    #region Property Getters

    /// <summary>
    ///     Asynchronously retrieve the current value of the Code property.
    /// </summary>
    public async Task<AttributeValue?> GetCode()
    {
        if (CoreJsModule is null)
        {
            return Code;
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
            return Code;
        }

        // get the property value
        AttributeValue? result = await JsComponentReference.InvokeJsMethod<AttributeValue?>(
            GeoBlazorSerialization.GET_PROPERTY, nameof(CodedValue), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token, "code");
        if (result is not null)
        {
#pragma warning disable BL0005
            Code = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(Code)] = Code;
        }

        return Code;

    }

    /// <summary>
    ///     Asynchronously retrieve the current value of the Name property.
    /// </summary>
    public async Task<string?> GetName()
    {
        if (CoreJsModule is null)
        {
            return Name;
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
            return Name;
        }

        // get the property value
        string? result = await JsComponentReference.InvokeJsMethod<string?>(
            GeoBlazorSerialization.GET_PROPERTY, nameof(CodedValue), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token, "name");
        if (result is not null)
        {
#pragma warning disable BL0005
            Name = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(Name)] = Name;
        }

        return Name;

    }

    #endregion

    #region Property Setters

    /// <summary>
    ///    Asynchronously set the value of the Code property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    public async Task SetCode(AttributeValue? value)
    {
#pragma warning disable BL0005
        Code = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Code)] = value;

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

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token,
            JsComponentReference, "code", value);

    }

    /// <summary>
    ///    Asynchronously set the value of the Name property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    public async Task SetName(string? value)
    {
#pragma warning disable BL0005
        Name = value!;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Name)] = value;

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

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token,
            JsComponentReference, "name", value);

    }

    #endregion
}