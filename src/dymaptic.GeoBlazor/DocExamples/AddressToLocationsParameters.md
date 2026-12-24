## Single line address field

<!-- key: dymaptic.GeoBlazor.Model.AddressToLocationsParameters#property:Address#2 hash: 4c3dc203a998e357 -->

```csharp
// ArcGIS: address is a { field_name: value } map naming the locator's single-line field.
// GeoBlazor's AddressToLocationsParameters.Address takes the single-line address itself.
AddressToLocationsParameters parameters = new("380 New York St, Redlands, CA 92373")
{
    MaxLocations = 5,
    OutFields = ["*"]
};

// LocationService, injected as @inject LocationService LocationService, runs the request.
List<AddressCandidate> candidates = await LocationService.AddressToLocations(
    parameters.Address!, maxLocations: 5, outFields: ["*"]);
```

## Multi field address

<!-- key: dymaptic.GeoBlazor.Model.AddressToLocationsParameters#property:Address#1 hash: 81afb02a5a98eda8 -->

```csharp
// ArcGIS: address also accepts the multi-field object { Street, City, State, Zone }.
// GeoBlazor's AddressToLocationsParameters.Address is a single-line string, so the multi-field
// form goes through the Address record that LocationService.AddressToLocations takes.
Address address = new("1234 W Main St", "Small Town", "WA", "99027");

List<AddressCandidate> candidates = await LocationService.AddressToLocations(address);
```
