## Profile variables

<!-- key: dymaptic.GeoBlazor.Components.Profile#class:Profile#1 hash: e6119d3a4281b02a -->

```csharp
// ArcGIS declares each Arcade variable the profile expressions may read, such as
// "$mapClick": { type: "geometry" }. GeoBlazor models a named variable as DictionaryVariable,
// and the profile takes the list.
var mapClick = new DictionaryVariable(name: "$mapClick");
var threshold = new DictionaryVariable(name: "$threshold");

var profile = new Profile(variables: [mapClick, threshold]);
```
