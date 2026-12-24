namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     The read-only <c>Workflow</c> class manages the different stages of an
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Editor/">editing</a> workflow.
/// </summary>
/// <remarks>
///     ArcGIS declares <c>Workflow</c> as an abstract class extending <c>EventedAccessor</c>, but it is modeled as a
///     record here (the concrete descendants <see cref="MergeFeaturesWorkflow" /> and friends are records, and a record
///     cannot derive from a class). Because the type is abstract and has no generated counterpart, this hand-written
///     root file supplies the <see cref="IInteractiveRecord" /> members the generator otherwise emits for a record that
///     has methods — without them, any generated getter that wires an <c>activeWorkflow</c> value fails to compile
///     (CS1061 on <c>CoreJsModule</c>, <c>AbortManager</c>, and <c>JsComponentReference</c>).
/// </remarks>
public abstract partial record Workflow : IInteractiveRecord
{
    /// <inheritdoc />
    public IJSObjectReference? JsComponentReference { get; set; }

    /// <inheritdoc />
    public AbortManager? AbortManager { get; set; }

    /// <inheritdoc />
    public Guid Id { get; set; } = Guid.NewGuid();

    /// <inheritdoc />
    public IJSObjectReference? CoreJsModule { get; set; }

}