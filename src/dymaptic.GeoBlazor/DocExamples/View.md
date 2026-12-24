## Map and view together

<!-- key: dymaptic.GeoBlazor.Components.Views.View#class:View#1 hash: 51d709ff2e755b7d -->

```razor
@* ArcGIS creates the Map, then the MapView that shows it. GeoBlazor renders the view and takes the Map
   as a child component. *@
<MapView Longitude="-118" Latitude="34" Zoom="10">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>
```

## Container element

<!-- key: dymaptic.GeoBlazor.Components.Views.View#class:View#2 hash: dc6d84b180a7943c -->

```razor
@* ArcGIS needs a div with an id for the view's container. GeoBlazor renders that element itself, so a
   page only needs the view component. *@
<MapView Longitude="-118" Latitude="34" Zoom="10">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>
```

## Add a graphic

<!-- key: dymaptic.GeoBlazor.Components.Views.View#property:Graphics#1 hash: e701cc6d9b169910 -->

```csharp
// ArcGIS: view.graphics.add(pointGraphic). GeoBlazor has the awaited AddToGraphics.
await view.AddToGraphics(pointGraphic);
```

## Remove a graphic

<!-- key: dymaptic.GeoBlazor.Components.Views.View#property:Graphics#2 hash: 95d50b1dc36cb135 -->

```csharp
await view.RemoveFromGraphics(pointGraphic);
```

## Wait for a layer view

<!-- key: dymaptic.GeoBlazor.Components.Views.View#method:WhenLayerView#1 hash: ff39771bdb2a4c2a -->

```csharp
// ArcGIS: view.whenLayerView(layer).then(…). GeoBlazor awaits the same call, and a failed creation
// surfaces as an exception.
LayerView? layerView = await view.WhenLayerView(featureLayer);

// The layer view for the layer is now ready.
```

## Missing map

<!-- key: dymaptic.GeoBlazor.Components.Views.View#property:ReadyState#1 hash: f632cd686816eaf5 -->

```csharp
// ArcGIS gives the view a default map when readyState reports "missing-map". In GeoBlazor the map is
// markup inside the view, so the fallback is a Map child that always renders.
if (view.ReadyState == ReadyState.MissingMap)
{
    await view.Map!.SetBasemap(new Basemap(basemapId: "streets-vector"));
}
```

## Content and rendering errors

<!-- key: dymaptic.GeoBlazor.Components.Views.View#property:ReadyState#2 hash: 00b22707ee2a8199 -->

```csharp
// ArcGIS switches to a working basemap on a content error and asks for a recovery on a rendering error.
switch (view.ReadyState)
{
    case ReadyState.MapContentError:
        // A layer failed to load, so fall back to a basemap that works.
        await view.Map!.SetBasemap(new Basemap(basemapId: "streets-vector"));

        break;
    case ReadyState.RenderingError:
        await view.TryFatalErrorRecovery();

        break;
    default:
        Console.WriteLine($"View is not ready: {view.ReadyState}");

        break;
}
```

## Recover from a fatal error

<!-- key: dymaptic.GeoBlazor.Components.Views.View#method:TryFatalErrorRecovery#1 hash: 2953bd5029bacf70 -->

```csharp
// ArcGIS waits for view.fatalError with reactiveUtils and then asks for a recovery. GeoBlazor exposes
// the error as a property and the recovery as a method.
if (view.FatalError is not null)
{
    await view.TryFatalErrorRecovery();
}
```

## Attribution text

<!-- key: dymaptic.GeoBlazor.Components.Views.View#property:AttributionItems#1 hash: 34a4e13a1e64ff12 -->

```csharp
// The items are complete once the view stops updating.
if (view.Updating != true)
{
    string attributionText = string.Join(" | ",
        view.AttributionItems?.Select(item => item.Text) ?? []);
}
```
