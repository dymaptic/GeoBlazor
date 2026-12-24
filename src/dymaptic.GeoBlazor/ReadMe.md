<p>
  <img id="geoblazor-logo" src="https://raw.githubusercontent.com/dymaptic/GeoBlazor/main/src/dymaptic.GeoBlazor/geoblazor-logo.png" alt="GeoBlazor" height="100" />
</p>

GeoBlazor wraps the ArcGIS Maps SDK for JavaScript in Razor components, so you can build interactive maps in an
ASP.NET Core Blazor app with C# and markup instead of JavaScript.

[![Build](https://img.shields.io/github/actions/workflow/status/dymaptic/GeoBlazor/main-release-build.yml?logo=github)](https://github.com/dymaptic/GeoBlazor/actions/workflows/main-release-build.yml)
[![Issues](https://img.shields.io/github/issues/dymaptic/GeoBlazor?logo=github)](https://github.com/dymaptic/GeoBlazor/issues)
[![Pull Requests](https://img.shields.io/github/issues-pr/dymaptic/GeoBlazor?logo=github&color=)](https://github.com/dymaptic/GeoBlazor/pulls)

[![NuGet](https://img.shields.io/nuget/v/dymaptic.GeoBlazor.svg?logo=nuget&logoColor=white)](https://www.nuget.org/packages/dymaptic.GeoBlazor/)
[![Downloads](https://img.shields.io/nuget/dt/dymaptic.GeoBlazor?logo=nuget&label=downloads)](https://www.nuget.org/stats/packages/dymaptic.GeoBlazor?groupby=Version)
[![Discord](https://img.shields.io/discord/1027907220949717033?color=%235865F2&label=chat&logo=discord&logoColor=white)](https://discord.gg/hcmbPzn4VW)

## GeoBlazor 5

This readme covers GeoBlazor 5. Version 5 ships as one package, `dymaptic.GeoBlazor`, which replaces the two 4.x
packages, `dymaptic.GeoBlazor.Core` and `dymaptic.GeoBlazor.Pro`. Everything both of those packages contained is in
the one package. GeoBlazor 5 is built on version 5.1 of the ArcGIS Maps SDK for JavaScript, which comes bundled in
the package, so there is nothing to install from npm.

If you are upgrading a 4.x app, start with the
[V5 migration guide](https://github.com/dymaptic/GeoBlazor/blob/main/docs/V5-Migration-Guide.md). It walks through
the package reference, namespace, service registration, and static asset path changes.

## Requirements

- .NET 10 or later. The library targets `net10.0`.
- A Blazor app with an interactive render mode: Blazor Server, Blazor WebAssembly, the Blazor Web App with any
  interactive mode, or a .NET MAUI Blazor Hybrid app.
- An ArcGIS API key or an ArcGIS OAuth app for anything that uses ArcGIS services, such as basemap styles. See
  [ArcGIS authentication](#arcgis-authentication).

## Start from a template

The template package creates a working GeoBlazor app with everything below already wired up:

```bash
dotnet new install dymaptic.GeoBlazor.Templates
dotnet new geoblazor -o MyMapApp
```

Use `geoblazor-wasm` for a standalone WebAssembly app, `geoblazor-maui` for a MAUI Blazor Hybrid app, or
`geoblazor-maui-web` for a MAUI app and a web app that share one component library. Run `dotnet new geoblazor -h` to
see the options, such as the interactive render mode.

## Add GeoBlazor to an existing app

### 1. Install the package

```bash
dotnet add package dymaptic.GeoBlazor
```

### 2. Register the services

In `Program.cs`, add the GeoBlazor services. In a Blazor Web App that uses WebAssembly or Auto rendering, do this in
both the server project and the `.Client` project.

```csharp
builder.Services.AddGeoBlazor(builder.Configuration);
```

### 3. Add the namespaces

The package adds global C# `using` directives for every GeoBlazor namespace except `dymaptic.GeoBlazor.Enums` and
`dymaptic.GeoBlazor.Model`, so C# files need nothing for the other namespaces. Add ordinary `using` directives for
those two where you use their types. Razor component tags don't see the global imports, so add the namespaces you use
to `_Imports.razor`:

```razor
@using dymaptic.GeoBlazor.Components
@using dymaptic.GeoBlazor.Components.Geometries
@using dymaptic.GeoBlazor.Components.Layers
@using dymaptic.GeoBlazor.Components.Symbols
@using dymaptic.GeoBlazor.Components.Views
@using dymaptic.GeoBlazor.Components.Widgets
@using dymaptic.GeoBlazor.Enums
```

The templates' `_Imports.razor` files list the full set.

GeoBlazor loads its own JavaScript and CSS, so you don't need to add any `<script>` or `<link>` tags to your app.

### 4. Add your ArcGIS credentials

Put your ArcGIS API key in `appsettings.json` or in user secrets:

```json
{
  "ArcGISApiKey": "YOUR_ARCGIS_API_KEY"
}
```

In a Blazor Web App with WebAssembly or Auto rendering, also add the key to `.Client/wwwroot/appsettings.json`. The
`.Client` project reads its own settings file once a page runs in WebAssembly, and the server's user secrets do not
reach it. A standalone Blazor WebAssembly project keeps the key in `wwwroot/appsettings.json`.

### 5. Add a map

Maps need an interactive render mode. This Blazor Web App page shows a topographic basemap centered on Des Moines,
Iowa:

```razor
@page "/map"
@rendermode InteractiveServer

<MapView Longitude="-93.6" Latitude="41.6" Zoom="11" Style="height: 600px; width: 100%;">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <HomeWidget Position="OverlayPosition.TopLeft" />
</MapView>
```

A Blazor Web App that renders this page with `InteractiveWebAssembly` or `InteractiveAuto` should use that render mode
instead of `InteractiveServer`. Standalone Blazor WebAssembly and .NET MAUI Blazor Hybrid apps are already
interactive, so leave the `@rendermode` line out there.

From here, add layers such as `FeatureLayer` and `GraphicsLayer` inside the `Map`, and widgets inside the
`MapView`. The [samples site](https://samples.geoblazor.com) shows most of them, with source in the
[GeoBlazor-Samples](https://github.com/dymaptic/GeoBlazor-Samples) repository.

## ArcGIS authentication

ArcGIS basemap styles, geocoding, routing, and secured content need credentials. GeoBlazor reads these top-level
settings from your configuration:

| Setting | Use |
|---|---|
| `ArcGISApiKey` | An API key from the [ArcGIS Location Platform](https://location.arcgis.com/) or ArcGIS Online. |
| `ArcGISAppId` | The client ID of an ArcGIS OAuth app, for apps where users sign in with an ArcGIS account. |
| `ArcGISPortalUrl` | Your ArcGIS Enterprise portal URL, usually ending in `/portal`. Needed only for ArcGIS Enterprise. |

You can also set these at runtime through the injectable `AuthenticationManager` service. The
[authentication guide](https://geoblazor.com/docs/authentication) covers OAuth and ArcGIS Enterprise in
more detail.

## Registration key

GeoBlazor does not require a key. Without a registration key, every feature works, and the library prints one
reminder to the browser console asking you to register at [geoblazor.com/keys](https://geoblazor.com/keys).
Registered keys from GeoBlazor 4.x, Core or Pro, are still recognized. If you have one, add it under the `GeoBlazor`
section:

```json
{
  "ArcGISApiKey": "YOUR_ARCGIS_API_KEY",
  "GeoBlazor": {
    "RegistrationKey": "YOUR_GEOBLAZOR_REGISTRATION_KEY"
  }
}
```

## Links

- [Documentation](https://geoblazor.com/docs/)
- [Samples site](https://samples.geoblazor.com) and [sample source](https://github.com/dymaptic/GeoBlazor-Samples)
- [V5 migration guide](https://github.com/dymaptic/GeoBlazor/blob/main/docs/V5-Migration-Guide.md) and
  [V5 release notes](https://github.com/dymaptic/GeoBlazor/blob/main/docs/V5-Release-Notes.md)
- [GeoBlazor home page](https://www.geoblazor.com)
- [Discord server](https://discord.gg/hcmbPzn4VW)
- [Contributing](https://github.com/dymaptic/GeoBlazor/blob/main/CONTRIBUTING.md)
- [Security policy](https://github.com/dymaptic/GeoBlazor/blob/main/SECURITY.md)

## License

GeoBlazor is licensed under the [MIT License](https://github.com/dymaptic/GeoBlazor/blob/main/LICENSE). GeoBlazor
4.7.0, released on 2026-10-15, published the former Pro package under MIT as well, so the whole library has been
open source since that release. Third-party code bundled with the package keeps its own license, listed in
[THIRD-PARTY-NOTICES.md](https://github.com/dymaptic/GeoBlazor/blob/main/THIRD-PARTY-NOTICES.md).
