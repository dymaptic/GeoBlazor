## Add a request interceptor

<!-- key: dymaptic.GeoBlazor.Components.RequestConfig#property:Interceptors#1 hash: 3a04791c06166d48 -->

```csharp
// ArcGIS pushes an interceptor object with before and after callbacks onto
// config.request.interceptors. GeoBlazor takes the same callbacks on a RequestInterceptor.
var interceptor = new RequestInterceptor(
    urls: [_featureLayerUrl],
    onBefore: SetMaxAllowableOffset,
    onAfter: ForceSsl);

await requestConfig.AddToInterceptors(interceptor);

Task<string> SetMaxAllowableOffset(RequestOptions requestOptions, string? url, RequestInterceptor interceptor)
{
    // A query that carries a maxAllowableOffset gets it cleared before the request goes out.
    return Task.FromResult(requestOptions.Query ?? string.Empty);
}

Task ForceSsl(AfterInterceptorCallbackResponse response)
{
    response.Ssl = true;

    return Task.CompletedTask;
}
```

## Proxy url for cross-origin requests

<!-- key: dymaptic.GeoBlazor.Components.RequestConfig#property:ProxyUrl#1 hash: 0252a2b71a118f3f -->

```csharp
// ArcGIS: config.request.proxyUrl = "/proxy/Java/proxy.jsp".
await requestConfig.SetProxyUrl("/proxy/Java/proxy.jsp");
```

## Add a trusted server

<!-- key: dymaptic.GeoBlazor.Components.RequestConfig#property:TrustedServers#1 hash: f1e27988127b41a7 -->

```csharp
// ArcGIS pushes the pattern onto config.request.trustedServers.
await requestConfig.AddToTrustedServers("[<protocol>//]<hostname>.<domain>[:<port>]");
```
