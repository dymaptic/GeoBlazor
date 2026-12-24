## Action column that zooms to the feature

<!-- key: dymaptic.GeoBlazor.Components.ActionColumnConfig#class:ActionColumnConfig#1 hash: fb5970c0e868b68c -->

```csharp
// ArcGIS: featureTable.viewModel.actionColumnConfig = { label, icon, callback }.
// GeoBlazor: the same configuration is a property of the table's view model, and the callback is a C# delegate.
FeatureTableViewModel viewModel = new()
{
    ActionColumnConfig = new ActionColumnConfig
    {
        Label = "Go to feature",
        Icon = "zoom-to-object",
        OnCallback = async (index, feature, native) =>
        {
            await mapView.GoTo(feature);
        }
    }
};
```
