namespace dymaptic.GeoBlazor.Components;

/// <summary>
///     The easing function used for the animation.
/// </summary>
[CodeGenerationIgnore]
public class GoToOptions3DEasingFunction : MapComponent, IGoToOptions3DEasing
{
    /// <summary>
    ///     Parameterless constructor for use as a Razor component.
    /// </summary>
    [ActivatorUtilitiesConstructor]
    public GoToOptions3DEasingFunction()
    {
    }

    /// <summary>
    ///     Parameterized component for use in C# code.
    /// </summary>
    /// <param name="easingFunction">
    ///     The custom easing function.
    /// </param>
    public GoToOptions3DEasingFunction(
        Expression<Func<double, long, double>>? easingFunction
    )
    {
        AllowRender = false;
        EasingFunction = easingFunction;
    }

    /// <summary>
    ///     Implicit conversion between a functional expression and a <see cref="GoToOptions3DEasingFunction" />.
    /// </summary>
    /// <param name="easingFunction">
    ///     The EasingFunction to use as the value.
    /// </param>
    public static implicit operator GoToOptions3DEasingFunction(Expression<Func<double, long, double>> easingFunction) =>
        new(easingFunction);

    /// <summary>
    ///     For internal use only. JavaScript function body to execute for the OnDisabled event.
    /// </summary>
    public string? JsEasingFunction => EasingFunction is not null
        ? CSharpToJSFunctionConverter.ToFunctionBody(EasingFunction)
        : null;

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Model.GoToOptions3DEasing.html#gotooptions3Deasingoneasingmapvieweasingfunction-property">GeoBlazor Docs</a>
    ///     Implementation of parent property Easing as a Function.
    /// </summary>
    [Parameter]
    public Expression<Func<double, long, double>>? EasingFunction { get; set; }

    /// <summary>
    ///     A convenience property that signifies whether a custom <see cref="EasingFunction" /> function was registered.
    /// </summary>
    public bool HasEasingFunction => EasingFunction is not null;
}