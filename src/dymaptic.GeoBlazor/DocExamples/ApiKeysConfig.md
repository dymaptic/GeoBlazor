## API keys per service scope

<!-- key: dymaptic.GeoBlazor.Components.ApiKeysConfig#class:ApiKeysConfig#1 hash: 4f747e316154fdb7 -->

```razor
@* ArcGIS: esriConfig.apiKeys.scopes = [ … ]. GeoBlazor: the Config component carries the same settings. *@
<Config ApiKeys="@_apiKeys" />

@code {
    private const string PortalUrl = "https://www.arcgis.com";
    private const string ServerUrl = "https://services.arcgis.com";

    private readonly ApiKeysConfig _apiKeys = new()
    {
        Scopes =
        [
            new ApiKeysScopeConfig
            {
                // The API key value.
                Token = "API_KEY_FOR_SERVICE",
                // The URLs the API key applies to.
                Urls = [PortalUrl, ServerUrl]
            }
            // More scopes can be added here.
        ]
    };
}
```

## API key for the basemap styles service

<!-- key: dymaptic.GeoBlazor.Components.ApiKeysConfig#class:ApiKeysConfig#2 hash: 9dd8c6567f1cbc1f -->

```razor
@* ArcGIS: esriConfig.apiKeys.basemapStyles = "…". GeoBlazor: the Config component carries the same setting. *@
<Config ApiKeys="@(new ApiKeysConfig { BasemapStyles = "API_KEY_FOR_BASEMAP_STYLES" })" />
```
