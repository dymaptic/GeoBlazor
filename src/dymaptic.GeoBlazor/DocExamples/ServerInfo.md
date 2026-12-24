## Register a server with the identity manager

<!-- key: dymaptic.GeoBlazor.Model.ServerInfo#property:HasServer#1 hash: dd1baacfb2ae38d3 -->

```csharp
// ArcGIS: esriId.registerServers([{ hasServer, server, tokenServiceUrl }]). GeoBlazor: the same call on the
// IdentityManager component, with one ServerInfo record per server.
IdentityManager identityManager = new();

await identityManager.RegisterServers(
[
    new ServerInfo
    {
        HasServer = true,
        Server = "https://server domain/arcgis",
        TokenServiceUrl = "https://server domain/arcgis/tokens/"
    }
]);
```
