## Point the API at an on-premise portal

<!-- key: dymaptic.GeoBlazor.Components.Config#class:Config#1 hash: 71621bde978bcae0 -->

```razor
@* ArcGIS imports the config module and sets portalUrl on it; GeoBlazor renders Config with the same values. *@
<Config PortalUrl="https://myHostName.esri.com/arcgis" />
```

## Assets path

<!-- key: dymaptic.GeoBlazor.Components.Config#property:AssetsPath#1 hash: 20ed6371d2008905 -->

```razor
@* ArcGIS: config.assetsPath = "./assets". *@
<Config AssetsPath="./assets" />
```

## Portal URL from code

<!-- key: dymaptic.GeoBlazor.Components.Config#property:PortalUrl#1 hash: 3a2a282040daabb8 -->

```csharp
// ArcGIS: config.portalUrl = "…". GeoBlazor sets the same value through the component.
var config = new Config(portalUrl: "https://myHostName.esri.com/arcgis");
```

## Reduced motion

<!-- key: dymaptic.GeoBlazor.Components.Config#property:RespectPrefersReducedMotion#1 hash: dac14df2597e6d8c -->

```razor
@* Setting this to false makes animations run even when the operating system asks for reduced motion. *@
<Config RespectPrefersReducedMotion="false" />
```
