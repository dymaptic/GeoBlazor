## Filter the templates

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTemplatesLegacyWidget#property:FilterFunction#1 hash: f52d6b9e976edd91 -->

```csharp
// ArcGIS receives a filter object with the template's label. GeoBlazor hands the same label in.
featureTemplates.OnFilterFunction = filter =>
    Task.FromResult(filter.Label?.Contains("Street") == true);
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTemplatesLegacyWidget#property:HeadingLevel#1 hash: b7677bf664e9c240 -->

```razor
@* Group labels render as an h3. *@
<FeatureTemplatesLegacyWidget HeadingLevel="HeadingLevel.H3" />
```
