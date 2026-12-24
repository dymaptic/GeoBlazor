# Blazor MAUI Test Runner

This project is an extension of the test runner for the GeoBlazor library. It is designed to be similar to a Unit Test runner in an IDE,
but with the addition of the map rendering capabilities necessary to truly test GeoBlazor, and allows
us to test the functionality within the context of a MAUI app on various platforms.

## Not in the solution

This project is deliberately left out of `dymaptic.GeoBlazor.slnx` and `dymaptic.GeoBlazor.test.slnx`.
It needs the .NET MAUI workloads (`dotnet workload install maui`) and a gitignored `appsettings.json`,
so a plain `dotnet build` of the solution would fail on a machine without them.

## Building

1. Install the MAUI workload, plus the Android workload if you build the Android target.
2. Create `appsettings.json` in this directory (see below). The `**/*.Maui/appsettings.json` rule in the root
   `.gitignore` keeps it out of Git.
3. Build one target framework at a time, for example on Windows:

```
dotnet build test/dymaptic.GeoBlazor.Test.Maui/dymaptic.GeoBlazor.Test.Maui.csproj -f net10.0-windows10.0.19041.0 -p:SkipESBuild=true
```

Windows also lists `net10.0-android`; macOS lists `net10.0-ios` and `net10.0-maccatalyst`.

## Not in the solution

This project is deliberately left out of `dymaptic.GeoBlazor.slnx` and `dymaptic.GeoBlazor.test.slnx`.
It needs the .NET MAUI workloads (`dotnet workload install maui`) and a gitignored `appsettings.json`,
so a plain `dotnet build` of the solution would fail on a machine without them.

## Building

1. Install the MAUI workload, plus the Android workload if you build the Android target.
2. Create `appsettings.json` in this directory (see below). The `**/*.Maui/appsettings.json` rule in the root `.gitignore` keeps it out of Git.
3. Build one target framework at a time, for example on Windows:

```
dotnet build test/dymaptic.GeoBlazor.Test.Maui/dymaptic.GeoBlazor.Test.Maui.csproj -f net10.0-windows10.0.19041.0 -p:SkipESBuild=true
```

Windows also builds `net10.0-android`; macOS also builds `net10.0-ios` and `net10.0-maccatalyst`.

To run the samples, you need to create the file `appsettings.json` in this directory, then add an ArcGIS API key to the file.

```json
{
  "ArcGisAPIKey": "YOUR_ARCGIS_API_KEY"
}
```

See https://docs.geoblazor.com/pages/authentication.html for more information on how to get your keys.


# Testing Notes

We have made every effort to make the test runner as consistent as possible. However, with the asynchronous and network-related
nature of the tests, and the need to have an ultimate time limit on tests, you will occasionally see tests fail that will
pass on a subsequent run. This issue is more pronounced if you try to run all tests at once, as the browser will struggle
to balance all of the JavaScript calls and the network requests to the ArcGIS servers running at once, and you will see
console messages about "too many WebGL contexts".

Suggested best practices:

1. Run tests in smaller batches, such as by class.
2. Re-run any failed tests before investigating code.
3. Run all tests in both Server and WebAssembly modes to ensure consistency.