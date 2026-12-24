## Go to a point

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#parameter:GoTo.Options#1 hash: a633c98e93cdefa5 -->

```csharp
Point pt = new(latitude: 49, longitude: -126);

await view.GoTo(pt);
```

## Go to a point and zoom with a duration

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#parameter:GoTo.Options#2 hash: a5b44772f6024f95 -->

```csharp
// ArcGIS passes { target, zoom } plus an options object. GeoBlazor takes the same options record.
var options = new GoToOptions2D(Duration: 5000);

await view.GoTo(pt, options);

// The zoom level is a view parameter rather than part of the GoTo target.
view.Zoom = 15;
```

## Go to a center and zoom

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#parameter:GoTo.Options#3 hash: 35a61105799bb9d9 -->

```csharp
// ArcGIS: view.goTo({ center: [-126, 49], zoom: 15 }). GeoBlazor sets the same view parameters.
view.Longitude = -126;
view.Latitude = 49;
view.Zoom = 15;
```

## Convert a map point to a screen point

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#parameter:ToScreen.Options#1 hash: 38720a7d059cf5b2 -->

```csharp
Point mapPoint = new(x: -49.97, y: 41.73, spatialReference: new SpatialReference(wkid: 4326));

// GeoBlazor awaits the conversion and returns a ScreenPoint.
ScreenPoint? screenPoint = await mapView.ToScreen(mapPoint);
```

## Wait for the analysis view

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#parameter:WhenAnalysisView.Analysis#1 hash: 11011bf809b26ecd -->

```csharp
// Analyses join the view through its Analyses parameter, not a view.analyses.add() call.
ElevationProfileAnalysis analysis = new();
view.Analyses = [analysis];

// ArcGIS: view.whenAnalysisView(analysis).then(...).catch(...). GeoBlazor returns null instead of rejecting.
ElevationProfileAnalysisView2D? analysisView = await view.WhenAnalysisView(analysis);
```

## Initial center

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#property:Center#1 hash: a5c27f8bfb3774b2 -->

```razor
@* ArcGIS sets center as a lon/lat pair. GeoBlazor takes the same pair as Longitude and Latitude. *@
<MapView Longitude="-112" Latitude="38">
    <Map />
</MapView>
```

## Center to an existing point

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#property:Center#2 hash: 78a2497204e1171b -->

```csharp
Point pt = new(x: 12804.24, y: -1894032.09, spatialReference: new SpatialReference(wkid: 2027));

view.Center = pt;
```

## Center from a projected point

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#property:Center#3 hash: 5b4d2f7dbbb36ea2 -->

```csharp
// ArcGIS loads projectOperator to reconcile the spatial references. GeoBlazor's view projects as needed.
Point centerPoint = new(x: -8746995, y: 4352308, spatialReference: new SpatialReference(wkid: 8857));

view.Center = centerPoint;
```

## Extent

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#property:Extent#1 hash: 173740d606d21a01 -->

```csharp
var extent = new Extent(xmin: -13056650, ymin: 6077558, xmax: -13055709, ymax: 6077938,
    spatialReference: new SpatialReference(wkid: 3857));

// Assigning the extent updates the view without animation.
view.Extent = extent;
```

## Initial zoom and center

<!-- key: dymaptic.GeoBlazor.Interfaces.IView2D#property:Zoom#2 hash: c82339a6e9dc087f -->

```razor
@* The map joins the view as child markup rather than a map property. *@
<MapView Longitude="-120" Latitude="34" Zoom="10">
    <Map>
        <Basemap>
            <BasemapStyle Name="ArcgisStreets" />
        </Basemap>
    </Map>
</MapView>
```
