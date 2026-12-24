## Interceptor that clears a query parameter

<!-- key: dymaptic.GeoBlazor.Components.RequestInterceptor#class:RequestInterceptor#1 hash: 83b158f536963099 -->

```csharp
// ArcGIS pushes an interceptor object with urls, before and after callbacks onto
// esriConfig.request.interceptors. GeoBlazor takes the same three parts.
var interceptor = new RequestInterceptor(
    urls: [_featureLayerUrl],
    onBefore: ClearMaxAllowableOffset,
    onAfter: ForceSsl);
```

## Interceptor that reports aborted requests

<!-- key: dymaptic.GeoBlazor.Components.RequestInterceptor#class:RequestInterceptor#2 hash: 1a14c9ac85bddb49 -->

```csharp
var featureLayer = new FeatureLayer(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/3");

// The error callback receives the same error object the JavaScript one does.
var interceptor = new RequestInterceptor(
    urls: [featureLayer.Url],
    onError: error =>
    {
        if (error.Name == "AbortError")
        {
            // Only aborted request errors matter here.
        }

        return Task.CompletedTask;
    });
```
