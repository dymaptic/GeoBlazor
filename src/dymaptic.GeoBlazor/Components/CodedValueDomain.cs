namespace dymaptic.GeoBlazor.Components;

[CodeGenerationIgnore]
public partial class CodedValueDomain : Domain
{
    /// <inheritdoc />
    public override DomainType Type => DomainType.CodedValue;

    #region Property Getters

    /// <summary>
    ///     Asynchronously retrieve the current value of the CodedValues property.
    /// </summary>
    public async Task<HashSet<CodedValue>?> GetCodedValues()
    {
        if (CoreJsModule is null)
        {
            return CodedValues;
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
            return CodedValues;
        }

        // get the property value
        HashSet<CodedValue>? result = await JsComponentReference!.InvokeAsync<HashSet<CodedValue>?>("getProperty",
            CancellationTokenSource.Token, "codedValues");
        if (result is not null)
        {
#pragma warning disable BL0005
            CodedValues = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(CodedValues)] = CodedValues;
        }

        return CodedValues;
    }

    #endregion

    #region Property Setters

    /// <summary>
    ///    Asynchronously set the value of the CodedValues property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    public async Task SetCodedValues(HashSet<CodedValue>? value)
    {
#pragma warning disable BL0005
        CodedValues = value!;
#pragma warning restore BL0005
        ModifiedParameters[nameof(CodedValues)] = value;

        if (CoreJsModule is null)
        {
            return;
        }

        JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>("getJsComponent",
            CancellationTokenSource.Token, Id);

        if (JsComponentReference is null)
        {
            return;
        }

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token,
            JsComponentReference, "codedValues", value);
    }

    #endregion

    #region Add to Collection Methods

    /// <summary>
    ///     Asynchronously adds elements to the CodedValues property.
    /// </summary>
    /// <param name="values">
    ///    The elements to add.
    /// </param>
    public async Task AddToCodedValues(params CodedValue[] values)
    {
        HashSet<CodedValue> join = CodedValues is null
            ? [.. values]
            : [.. CodedValues, .. values];
        await SetCodedValues(join);
    }

    #endregion

    #region Remove From Collection Methods


    /// <summary>
    ///     Asynchronously remove an element from the CodedValues property.
    /// </summary>
    /// <param name="values">
    ///    The elements to remove.
    /// </param>
    public async Task RemoveFromCodedValues(params CodedValue[] values)
    {
        if (CodedValues is null)
        {
            return;
        }
        await SetCodedValues(CodedValues.Except(values).ToHashSet());
    }


    #endregion

    /// <inheritdoc/>
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case CodedValue codedValue:
                CodedValues ??= [];
                CodedValues = [.. CodedValues, codedValue];
                break;
            default:
                await base.RegisterChildComponent(child);
                break;
        }
    }

    /// <inheritdoc/>
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case CodedValue codedValue:
                CodedValues = CodedValues?.Except([codedValue]).ToHashSet()!;
                break;
            default:
                await base.UnregisterChildComponent(child);
                break;
        }
    }
}