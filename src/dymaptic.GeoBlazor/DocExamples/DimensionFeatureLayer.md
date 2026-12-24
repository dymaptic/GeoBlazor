## Dimension feature layer from a URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.DimensionFeatureLayer#class:DimensionFeatureLayer#1 hash: cddafe193256edd9 -->

```razor
@* ArcGIS reaches into the DOM for the arcgis-map element and calls map.add(). GeoBlazor
   renders the layer as a child of Map. *@
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        <DimensionFeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/LakeDimensions/FeatureServer/0" />
    </Map>
</MapView>
```

## Requested fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.DimensionFeatureLayer#property:OutFields#2 hash: 3154a68d985bd66c -->

```csharp
var layer = new DimensionFeatureLayer(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/LakeDimensions/FeatureServer/0");

// The requested fields also join DimensionFeatureLayerView.availableFields, so client-side
// filtering and querying can use them.
layer.OutFields = ["NAME", "POP_2010", "FIPS", "AREA"];
```
