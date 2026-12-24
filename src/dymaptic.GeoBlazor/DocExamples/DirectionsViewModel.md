## Directions view model with an API key and a route layer

<!-- key: dymaptic.GeoBlazor.Components.DirectionsViewModel#class:DirectionsViewModel#1 hash: bde9268652c43da5 -->

```csharp
// ArcGIS: new DirectionsViewModel({ apiKey, layer }) then load(). GeoBlazor takes the same pair in the constructor.
var routeLayer = new RouteLayer();
var directionsViewModel = new DirectionsViewModel(apiKey: "your api key", layer: routeLayer);

// Load() loads the view model's routing resources, including the route service description.
await directionsViewModel.Load();
```

## Choose a travel mode

<!-- key: dymaptic.GeoBlazor.Components.DirectionsViewModel#property:SelectedTravelMode#1 hash: b2b15e682f092237 -->

```csharp
await directionsViewModel.Load();

// ArcGIS: selectedTravelMode = travelModes.find(({ name }) => name === "Walking Time").
// GeoBlazor reads the same list and assigns the same mode.
TravelMode? walkingTime = directionsViewModel.TravelModes?.FirstOrDefault(mode => mode.Name == "Walking Time");
directionsViewModel.SelectedTravelMode = walkingTime;
```
