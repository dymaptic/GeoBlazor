## Read a response after the request

<!-- key: dymaptic.GeoBlazor.Model.AfterInterceptorCallbackResponse#class:AfterInterceptorCallbackResponse#1 hash: 79ef1b64d743b181 -->

```razor
@* ArcGIS: esriRequest(url, { responseType: "json" }).then(response => response.data).
   GeoBlazor: a RequestInterceptor registered on the request config receives the response after ArcGIS
   fetches it, as Data. *@
<Config>
    <RequestConfig>
        <RequestInterceptor Urls="@_urls" OnAfter="OnAfterRequest" />
    </RequestConfig>
</Config>

@code {
    private readonly string[] _urls =
    [
        "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson"
    ];

    private Task OnAfterRequest(AfterInterceptorCallbackResponse response)
    {
        // The requested data, as ArcGIS received it.
        string geoJson = response.Data;
        return Task.CompletedTask;
    }
}
```
