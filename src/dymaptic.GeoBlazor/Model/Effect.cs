namespace dymaptic.GeoBlazor.Model;

/// <summary>
///  <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-FeatureEffect.html#Effect">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
/// <param name="Items">
///     A collection of effects to be applied to a layer or layerView at the corresponding scale.
/// </param>
[CodeGenerationIgnore]
// the string convenience constructor below makes constructor selection ambiguous for System.Text.Json
[method: JsonConstructor]
public record Effect(IReadOnlyCollection<EffectItem> Items)
{
    /// <summary>
    ///     Implicit conversion from string to Effect. This allows a string to be automatically converted to an Effect instance, using the string as the Value property of a single EffectItem in the Items collection.
    /// </summary>
    public Effect(string value, double? scale = null) : this([new EffectItem(value, scale)])
    {
    }

    /// <summary>
    ///     Implicit conversion from string to Effect. This allows a string to be automatically converted to an Effect instance, using the string as the Value property.
    /// </summary>
    /// <param name="value">
    ///     The string value to be used as the Value property of the Effect instance.
    ///     This allows a string to be automatically converted to an Effect instance, using the string as the Value property.
    /// </param>
    public static implicit operator Effect(string value)
    {
        return new Effect([new EffectItem(value)]);
    }

    /// <summary>
    ///     Implicit conversion from EffectItem to Effect. This allows an EffectItem to be automatically converted to an Effect instance, using the EffectItem as the single item in the Items collection.
    /// </summary>
    /// <param name="value">
    ///     The EffectItem to be used as the single item in the Items collection of the Effect instance.
    /// </param>
    public static implicit operator Effect(EffectItem value)
    {
        return new Effect([value]);
    }


    /// <summary>
    ///     A collection of effects to be applied to a layer or layerView at the corresponding scale.
    /// </summary>
    public IReadOnlyCollection<EffectItem> Items { get; set; } = Items;
}

/// <summary>
///     A single effect to be applied to a layer or layerView at the corresponding scale. Use only when setting a scale dependent effect.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-FeatureEffect.html#Effect">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
/// <param name="Value">
///     The effect to be applied to a layer or layerView at the corresponding scale. Use only when setting a scale dependent effect.
/// </param>
/// <param name="Scale">
///     The scale of the view for the effect to take place. Use only when setting a scale dependent effect.
/// </param>
[CodeGenerationIgnore]
public record EffectItem(
    string? Value = null,
    double? Scale = null
)
{
    /// <summary>
    ///     Implicit conversion from string to EffectItem. This allows a string to be automatically converted to an EffectItem instance, using the string as the Value property.
    /// </summary>
    /// <param name="value">
    ///     The string value to be used as the Value property of the EffectItem instance.
    ///     This allows a string to be automatically converted to an EffectItem instance, using the string as the Value property.
    /// </param>
    public static implicit operator EffectItem(string value)
    {
        return new EffectItem(value);
    }


    /// <summary>
    ///     The scale of the view for the effect to take place. Use only when setting a scale dependent effect.
    /// </summary>
    public double? Scale { get; set; } = Scale;
    /// <summary>
    ///     The effect to be applied to a layer or layerView at the corresponding scale. Use only when setting a scale dependent effect.
    /// </summary>
    public string? Value { get; set; } = Value;
}