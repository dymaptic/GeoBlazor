namespace dymaptic.GeoBlazor.Components;

/// <summary>
///     The easing function used for the animation.
/// </summary>
[CodeGenerationIgnore]
public partial class GoToOptions2DEasing : MapComponent, IGoToOptions2DEasing
{
    // Add custom code to this file to override generated code
    /// <summary>
    ///     Parameterless constructor for use as a Razor Component.
    /// </summary>
    [ActivatorUtilitiesConstructor]
    public GoToOptions2DEasing()
    {
    }

    /// <summary>
    ///     Constructor for use in C# code. Use named parameters (e.g., item1: value1, item2: value2) to set properties in any order.
    /// </summary>
    /// <param name="easingValue">
    ///     The easing value
    /// </param>
    public GoToOptions2DEasing(Easing easingValue)
    {
        EasingValue = easingValue;
    }

    #region Union Conversion Operators
    /// <summary>
    ///     Implicit conversion between <see cref="Easing" /> and <see cref="GoToOptions2DEasing" />.
    /// </summary>
    /// <param name="easingValue">
    ///     The Easing to use as the value.
    /// </param>
    public static implicit operator GoToOptions2DEasing(Easing easingValue) =>
        new(easingValue: easingValue);

    #endregion

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.GoToOptions2DEasing.html#gotooptions2deasingeasingvalue-property">GeoBlazor Docs</a>
    ///     Implementation of parent class as Easing.
    /// </summary>
    [ArcGISProperty]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public Easing? EasingValue { get; set; }
}