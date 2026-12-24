## Feature effect driven by a filter

<!-- key: dymaptic.GeoBlazor.Components.FeatureEffect#class:FeatureEffect#1 hash: 3eb71795a2873ee4 -->

```csharp
// ArcGIS: layer.featureEffect = new FeatureEffect({ filter, excludedEffect }).
// GeoBlazor: Filter takes the LayerFeatureFilter record, which mirrors the JavaScript FeatureFilter.
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

var featureFilter = new LayerFeatureFilter(
    Geometry: filterGeometry,
    SpatialRelationship: RestSpatialRelationship.Intersects,
    Distance: distance,
    Units: QueryUnits.Feet);

// Features outside the buffer are grayed out.
await layer.SetFeatureEffect(new FeatureEffect(
    filter: featureFilter,
    excludedEffect: "grayscale(100%) opacity(30%)"));
```

## Dim the features that fail the filter

<!-- key: dymaptic.GeoBlazor.Components.FeatureEffect#property:ExcludedEffect#1 hash: 0f70ef012c13bc27 -->

```csharp
// ArcGIS: featureEffect.excludedEffect = "grayscale(50%) opacity(30%)".
// GeoBlazor: ExcludedEffect is an Effect, and a plain string converts to one.
var effect = new FeatureEffect(filter: new LayerFeatureFilter(Where: "POPULATION > 1000000"))
{
    ExcludedEffect = "grayscale(50%) opacity(30%)"
};
```

## Emphasize the features that pass the filter

<!-- key: dymaptic.GeoBlazor.Components.FeatureEffect#property:IncludedEffect#1 hash: 54140074edb2ff3e -->

```csharp
// ArcGIS: featureEffect.includedEffect = "sepia(70%) saturate(150%) ...".
// GeoBlazor: set the same string on IncludedEffect; the string converts to an Effect.
var effect = new FeatureEffect(filter: new LayerFeatureFilter(Where: "POPULATION > 1000000"))
{
    IncludedEffect = "sepia(70%) saturate(150%) hue-rotate(320deg) opacity(60%)"
};
```
