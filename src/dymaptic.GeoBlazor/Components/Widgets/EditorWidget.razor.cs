namespace dymaptic.GeoBlazor.Components.Widgets;

public partial class EditorWidget
{
    /// <summary>
    ///     Starts the update workflow with a V4 sequence of candidate features.
    /// </summary>
    /// <param name="candidates">The candidate features.</param>
    [Obsolete("Use StartUpdateWorkflowAtMultipleFeatureSelection with an IReadOnlyCollection<Graphic> instead.")]
    public Task StartUpdateWorkflowAtMultipleFeatureSelection(IEnumerable<Graphic> candidates)
    {
        return StartUpdateWorkflowAtMultipleFeatureSelection((IReadOnlyCollection<Graphic>)candidates?.ToArray()!);
    }

    /// <inheritdoc />
    public override WidgetType Type => WidgetType.Editor;


}