namespace dymaptic.GeoBlazor.Components;

public partial class FeatureReductionCluster
{


    /// <inheritdoc/>
    public override FeatureReductionType Type => FeatureReductionType.Cluster;



    /// <inheritdoc/>
    public override async Task RegisterChildComponent(MapComponent child)
    {
        Layer? layer = Parent as Layer;
        switch (child)
        {
            case AggregateField aggregateField:
                if (_fields.Add(aggregateField) && layer is not null && MapRendered)
                {
                    await layer.UpdateLayer();
                }

                break;
            case LabelClass label:
                if (_labelingInfo.Add(label) && layer is not null && MapRendered)
                {
                    await layer.UpdateLayer();
                }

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
            case AggregateField aggregateField:
                _fields.Remove(aggregateField);
                break;
            case LabelClass label:
                _labelingInfo.Remove(label);
                break;

            default:
                await base.UnregisterChildComponent(child);
                break;
        }
    }


    private HashSet<AggregateField> _fields = new();
    private HashSet<LabelClass> _labelingInfo = new();
}