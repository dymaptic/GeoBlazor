## Addresses from field maps

<!-- key: dymaptic.GeoBlazor.Model.AddressesToLocationsParameters#property:Addresses#1 hash: 872aa9f3cedf1bfe -->

```csharp
// ArcGIS: each addresses entry is a field map such as { "OBJECTID": 0, "Single Line Input": "77 Main St, …" }.
// GeoBlazor's Addresses collects the address strings, and LocationService names the single-line field.
AddressesToLocationsParameters parameters = new()
{
    Addresses = ["77 Main St, Plymouth, NH 03264"],
    CountryCode = "US"
};

List<AddressCandidate> candidates = await LocationService.AddressesToLocations(
    [.. parameters.Addresses!],
    parameters.CountryCode,
    addressSearchStringParameterName: "Single Line Input");
```
