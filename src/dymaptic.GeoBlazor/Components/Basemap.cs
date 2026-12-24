namespace dymaptic.GeoBlazor.Components;

public partial class Basemap
{
    /// <inheritdoc />
    [CodeGenerationIgnore]
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Layer layer:
                // add the new layer first so that it ends up on the bottom
                if (layer.IsBasemapReferenceLayer == true)
                {
                    ReferenceLayers = [layer, .. (ReferenceLayers ?? [])];
                    ModifiedParameters[nameof(ReferenceLayers)] = ReferenceLayers;
                }
                else
                {
                    BaseLayers = [layer, .. (BaseLayers ?? [])];
                    ModifiedParameters[nameof(BaseLayers)] = BaseLayers;
                }

                break;
            default:
                await base.RegisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    [CodeGenerationIgnore]
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Layer layer:
                // Remove the layer from whichever collection holds it. Basemap manages its
                // layers through the BaseLayers/ReferenceLayers collections (synced to JS via
                // SetBaseLayers/SetReferenceLayers), not through a View, so we update the
                // collection state directly here.
                if (BaseLayers is not null && BaseLayers.Contains(layer))
                {
                    BaseLayers = BaseLayers.Where(l => l != layer).ToList();
                    ModifiedParameters[nameof(BaseLayers)] = BaseLayers;
                }

                if (ReferenceLayers is not null && ReferenceLayers.Contains(layer))
                {
                    ReferenceLayers = ReferenceLayers.Where(l => l != layer).ToList();
                    ModifiedParameters[nameof(ReferenceLayers)] = ReferenceLayers;
                }

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    [CodeGenerationIgnore]
    public override void ValidateRequiredChildren()
    {
        base.ValidateRequiredChildren();

        if (BaseLayers is not null)
        {
            foreach (Layer layer in BaseLayers)
            {
                layer.ValidateRequiredChildren();
            }
        }

        if (ReferenceLayers is not null)
        {
            foreach (Layer layer in ReferenceLayers)
            {
                layer.ValidateRequiredChildren();
            }
        }
    }
}