## Camera from a heading, tilt and x/y/z position

<!-- key: dymaptic.GeoBlazor.Components.Camera#property:Heading#1 hash: 5013904da2e0d733 -->

```razor
@* ArcGIS: new Camera({ heading, tilt, position: [x, y, z] }). GeoBlazor exposes the same three
   values on SceneView, with the position typed as a Point. *@
<SceneView CameraHeading="90"
           CameraTilt="45"
           CameraPosition="@(new Point(longitude: -122, latitude: 38, z: 20000))" />
```

## Camera with a geographic position

<!-- key: dymaptic.GeoBlazor.Components.Camera#property:Heading#2 hash: 612c833177a05588 -->

```csharp
var cam = new Camera(
    heading: 90,
    tilt: 45,
    position: new Point(longitude: -122, latitude: 38, z: 20000, spatialReference: new SpatialReference(3857)));

// ArcGIS: view.camera = cam. GeoBlazor pushes the camera to the scene through SetCamera.
await sceneView.SetCamera(cam);
```

## Change the heading of the current camera

<!-- key: dymaptic.GeoBlazor.Components.Camera#property:Heading#3 hash: 1697450d9945ab60 -->

```csharp
// ArcGIS clones the camera, edits the copy, and reassigns it. GeoBlazor sets the heading on the
// view's camera in one awaited call.
await sceneView.SetCameraHeading(180);
```

## Go to a point facing due south

<!-- key: dymaptic.GeoBlazor.Components.Camera#property:Heading#4 hash: 266dc91e2707244c -->

```csharp
// ArcGIS: view.goTo({ target: pt, heading: 180 }). GoToOptions3D carries no heading, so GeoBlazor
// puts the heading on a Camera aimed at the same point.
var point = new Point(longitude: -122.4194, latitude: 37.7749);

await sceneView.GoTo(camera: new Camera(position: point, heading: 180));
```

## Set the camera position by latitude and longitude

<!-- key: dymaptic.GeoBlazor.Components.Camera#property:Position#1 hash: 41f277f54a127492 -->

```csharp
// ArcGIS: view.camera.clone(), set cam.position, then view.goTo(cam). GeoBlazor builds the camera
// directly; the position's z value is an altitude in meters.
await sceneView.GoTo(camera: new Camera(position: new Point(latitude: 38, longitude: -122, z: 50000)));
```

## Camera built from a latitude and longitude

<!-- key: dymaptic.GeoBlazor.Components.Camera#property:Tilt#1 hash: 09f4e2bd57ca50e8 -->

```razor
@* ArcGIS autocasts position to a Point and the spatial reference to a wkid pair. GeoBlazor takes
   the Point itself, so the spatial reference is set on it. *@
<SceneView CameraHeading="90"
           CameraTilt="45"
           CameraPosition="@(new Point(latitude: 38, longitude: -122, spatialReference: new SpatialReference(3857)))" />
```

## Go to a point facing directly down

<!-- key: dymaptic.GeoBlazor.Components.Camera#property:Tilt#2 hash: 272887e94b0f178c -->

```csharp
// ArcGIS: view.goTo({ target: pt, tilt: 0 }). GeoBlazor carries the tilt on a Camera, where 0 looks
// straight down and 90 looks parallel to the surface.
var point = new Point(longitude: -122.4194, latitude: 37.7749);

await sceneView.GoTo(camera: new Camera(position: point, tilt: 0));
```
