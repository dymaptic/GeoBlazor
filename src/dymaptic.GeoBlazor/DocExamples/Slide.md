## Slide names the layers it shows

<!-- key: dymaptic.GeoBlazor.Model.Slide#property:VisibleLayers#1 hash: 3ec1c487bc42ed4b -->

```csharp
// ArcGIS: slide.visibleLayers = [{ id: scene.layers.at(1).id }, { id: scene.ground.layers.at(0).id }].
// GeoBlazor: one SlideVisibleLayer per visible layer, carrying that layer's ArcGISLayerId.
IReadOnlyList<Layer> layers = sceneView.Layers ?? [];
IReadOnlyList<IElevationLayerUnion> groundLayers = sceneView.Ground?.Layers ?? [];

slide.VisibleLayers =
[
    new SlideVisibleLayer { SlideVisibleLayerId = layers[1].ArcGISLayerId },
    new SlideVisibleLayer { SlideVisibleLayerId = groundLayers[0].ArcGISLayerId }
];
```

## Slide enables only the first focus area

<!-- key: dymaptic.GeoBlazor.Model.Slide#property:EnabledFocusAreas#1 hash: fc1842c694ef1a62 -->

```csharp
// ArcGIS: slide.enabledFocusAreas = [view.map.focusAreas.areas.at(0).id]. GeoBlazor reads the same ids
// from the scene view's focus areas.
string? firstFocusAreaId = sceneView.FocusAreas?.Areas?.FirstOrDefault()?.FocusAreaId;

slide.EnabledFocusAreas = firstFocusAreaId is null ? [] : [firstFocusAreaId];
```

## Apply a slide without animating

<!-- key: dymaptic.GeoBlazor.Model.Slide#parameter:ApplyTo.Options#1 hash: 0e880fc6d621dd77 -->

```csharp
// ArcGIS: slide.applyTo(view, { animate: false }). GeoBlazor: ApplyTo takes the view and a GoToOptions3D.
await slide.ApplyTo(sceneView, new GoToOptions3D { Animate = false });
```

## Capture a slide from the view and add it to the presentation

<!-- key: dymaptic.GeoBlazor.Model.Slide#parameter:CreateFrom.Options#1 hash: 346ffe2a6c63c22d -->

```csharp
// ArcGIS: Slide.createFrom(view), then presentation.slides.add(slide).
// GeoBlazor: UpdateFrom captures the view and returns the new slide, which then joins the presentation.
Slide slide = (await new Slide().UpdateFrom(sceneView))!;

await presentation.AddToSlides(slide);
```

## Apply a slide with a maximum animation time

<!-- key: dymaptic.GeoBlazor.Model.Slide#parameter:ApplyTo.Options#2 hash: 4c1f2b2deb1fa974 -->

```csharp
// ArcGIS: slide.applyTo(view, { maxDuration: 2000 }). GeoBlazor: MaxDuration is in milliseconds too.
await slide.ApplyTo(sceneView, new GoToOptions3D { MaxDuration = 2000 });
```

## Capture slides at several camera headings

<!-- key: dymaptic.GeoBlazor.Model.Slide#parameter:CreateFrom.Options#2 hash: a543c9566ae20ffc -->

```csharp
// ArcGIS: view.goTo({ heading: 0 }, { animate: false }) then Slide.createFrom(view).
// GeoBlazor: a Camera carries the heading, and UpdateFrom returns the slide capturing the resulting state.
await sceneView.GoTo(new Camera { Heading = 0 }, new GoToOptions3D { Animate = false });

Slide northSlide = (await new Slide().UpdateFrom(sceneView))!;

await sceneView.GoTo(new Camera { Heading = 90 }, new GoToOptions3D { Animate = false });

Slide eastSlide = (await new Slide().UpdateFrom(sceneView))!;

await presentation.AddToSlides(northSlide, eastSlide);
```

## Capture a slide now and apply it later

<!-- key: dymaptic.GeoBlazor.Model.Slide#class:Slide#1 hash: aefc70cb5d0e0cb5 -->

```csharp
// ArcGIS: Slide.createFrom(view) and later slides.at(0).applyTo(view).
// GeoBlazor: UpdateFrom returns the captured slide, and the presentation hands it back by index.
Slide slide = (await new Slide().UpdateFrom(sceneView))!;

await presentation.AddToSlides(slide);

// At a later time
IReadOnlyList<Slide>? slides = await presentation.GetSlides();

await slides![0].ApplyTo(sceneView);
```

## Apply a slide and continue when it finishes

<!-- key: dymaptic.GeoBlazor.Model.Slide#parameter:ApplyTo.Options#3 hash: fd69a2fe1b699cbf -->

```csharp
// ArcGIS: slide.applyTo(view, { maxDuration: 2000 }).then(…). GeoBlazor: ApplyTo is awaitable, so the code
// after the await is the callback.
await slide.ApplyTo(sceneView, new GoToOptions3D { MaxDuration = 2000 });

Console.WriteLine("Slide applied to the view.");
```
