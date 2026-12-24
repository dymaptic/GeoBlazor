## Choose one WMS sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:Sublayers#1 hash: d4ddb9092fecfdab -->

```razor
@* Sublayers are components; naming one restricts the layer to that sublayer. *@
<WMSLayer Url="url-to-wms-service">
    <WMSSublayer Name="sublayer-name" />
</WMSLayer>
```

## Keep only the sublayer found by name

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:Sublayers#2 hash: 6f7021bff8e6fa09 -->

```csharp
await wmsLayer.Load();

WMSSublayer? sublayer = await wmsLayer.FindSublayerByName("sublayer-name");

if (sublayer is not null)
{
    // Assigning a single sublayer leaves every other one out of the layer.
    await wmsLayer.SetSublayers([sublayer]);
}
```

## Sublayer by name

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#parameter:FindSublayerByName.Name#1 hash: 5e1844820ad68a76 -->

```csharp
await wmsLayer.Load();

// ArcGIS returns the sublayer synchronously; GeoBlazor awaits it.
WMSSublayer? subLayer = await wmsLayer.FindSublayerByName("RADAR_1KM_RDBR");

// "RADAR - Radar reflectivity (Rain) (1 km) [dBZ]"
Console.WriteLine(subLayer?.Title);
// "Composite of American and Canadian weather radars updated every 10 minutes"
Console.WriteLine(subLayer?.Description);
```

## Names of the sublayers that render

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:AllSublayers#1 hash: 2d4e661cbceb7803 -->

```csharp
await layer.Load();

// A grouping sublayer has sublayers of its own; the leaves are the ones actually drawn.
IEnumerable<string?> names = layer.AllSublayers
    ?.Where(sublayer => sublayer.Sublayers is null or { Count: 0 })
    .Select(sublayer => sublayer.Name) ?? [];

Console.WriteLine($"Names of all child sublayers {string.Join(", ", names)}");
```

## Time dimension of a WMS layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:Dimensions#1 hash: 1c7a98257f92e278 -->

```csharp
var layer = new WMSLayer(url:
    "https://public-wms.met.no/verportal/verportal.map?request=GetCapabilities&service=WMS&version=1.3.0");

await layer.Load();

// A WMS layer can hold only one time dimension, and it is found by name.
TimeDimension? timeDimension = (await layer.GetDimensions())?
    .OfType<TimeDimension>()
    .FirstOrDefault(dimension => dimension.Name == TimeDimensionName.Time);
```

## Time slider over a WMS time dimension

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:Dimensions#2 hash: c6f1405d5936505c -->

```razor
<WMSLayer @ref="layer" Url="https://geo.weather.gc.ca/geomet" />
<TimeSliderWidget @ref="timeSlider" Mode="TimeSliderMode.Instant" TimeVisible="true" Loop="true" />

@code {
    private WMSLayer? layer;
    private TimeSliderWidget? timeSlider;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || layer is null || timeSlider is null)
        {
            return;
        }

        TimeDimension? timeDimension = null;

        foreach (IWMSLayerDimension dimension in await layer.GetDimensions() ?? [])
        {
            if (dimension is TimeDimension time)
            {
                timeDimension = time;
            }
        }

        // The dimension's extent is the service's array of dates. GeoBlazor types it as object.
        object[] dateObjects = timeDimension?.Extent as object[] ?? [];
        DateTime[] dates = new DateTime[dateObjects.Length];

        for (int i = 0; i < dateObjects.Length; i++)
        {
            dates[i] = (DateTime)dateObjects[i];
        }

        if (dates.Length == 0)
        {
            return;
        }

        // The slider spans every date, and its thumb snaps to each one.
        await timeSlider.SetFullTimeExtent(new TimeExtent(dates[0], dates[^1]));
        await timeSlider.SetStops(new StopsByDates(dates));
    }
}
```

## Feature info format a popup requests

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:FeatureInfoFormat#1 hash: 5dd797d4765d9e28 -->

```csharp
var layer = new WMSLayer(url: "http://ows.terrestris.de/osm/service");
await layer.Load();

// ArcGIS reads layer.featureInfoFormat; GeoBlazor awaits GetFeatureInfoFormat().
FeatureInfoFormat? format = await layer.GetFeatureInfoFormat();

Console.WriteLine(format); // Text_Html
```

## MIME types the service supports for GetFeatureInfo

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:FeatureInfoFormats#1 hash: a15e66c43fe390a1 -->

```csharp
var layer = new WMSLayer(url: "https://maps.dwd.de/geoserver/dwd/wms");
await layer.Load();

IReadOnlyList<string>? formats = await layer.GetFeatureInfoFormats();

Console.WriteLine(string.Join(", ", formats ?? []));
```

## Custom feature info request

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:FetchFeatureInfoFunction#1 hash: 33eeb1da0b731a78 -->

```csharp
// ArcGIS assigns an async callback to fetchFeatureInfoFunction; GeoBlazor takes the same delegate.
layer.FetchFeatureInfoFunction = FetchFeatureInfoAsync;

async Task<Graphic[]> FetchFeatureInfoAsync(Dictionary<string, string> query)
{
    // Ask for a GeoJSON response and only the first five features.
    query["info_format"] = "application/json";
    query["feature_count"] = "5";

    // Send the request from the app, and turn each GeoJSON feature into a Graphic.
    Graphic[] graphics = [];

    return graphics;
}
```

## Feature info URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:FeatureInfoUrl#1 hash: d3d660e63aa82332 -->

```csharp
// ArcGIS builds the whole GetFeatureInfo request from the click point, the view extent and the visible
// sublayers. GeoBlazor exposes the base URL; the query string is the app's to send.
string? featureInfoUrl = await layer.GetFeatureInfoUrl();

Console.WriteLine(featureInfoUrl);
```

## Layer time extent that ignores the view's

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:TimeExtent#2 hash: a3dc73bba64f1759 -->

```razor
@* With UseViewTime false the layer honors its own time extent and ignores the view's. *@
<WMSLayer Url="https://geo.weather.gc.ca/geomet"
          TimeExtent="@_timeExtent"
          UseViewTime="false" />

@code {
    private readonly TimeExtent _timeExtent =
        new(new DateTime(2020, 9, 12, 0, 0, 0, DateTimeKind.Utc), new DateTime(2020, 9, 14, 0, 0, 0, DateTimeKind.Utc));
}
```

## Layer and view time extents

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:TimeExtent#3 hash: 589b67fbe58176e7 -->

```razor
<MapView @ref="view" Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        @* Features within the intersection of the view and layer extents are drawn, so 1976 to 1981. *@
        <WMSLayer Url="https://geo.weather.gc.ca/geomet" TimeExtent="@_layerTimeExtent" />
    </Map>
</MapView>

@code {
    private MapView? view;
    private readonly TimeExtent _layerTimeExtent = new(new DateTime(1974, 1, 1), new DateTime(1981, 1, 1));
    private readonly TimeExtent _viewTimeExtent = new(new DateTime(1976, 1, 1), new DateTime(2002, 1, 1));

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || view is null)
        {
            return;
        }

        // ArcGIS sets view.timeExtent; GeoBlazor's views take no TimeExtent parameter, so it is a method.
        await view.SetTimeExtent(_viewTimeExtent);
    }
}
```

## Read whether the layer follows the view's time

<!-- key: dymaptic.GeoBlazor.Components.Layers.WMSLayer#property:UseViewTime#1 hash: 120970623d5ffd56 -->

```csharp
// ArcGIS reads layer.useViewTime directly; GeoBlazor awaits GetUseViewTime().
if (await wmsLayer.GetUseViewTime() == true)
{
    TimeExtent? viewTimeExtent = await view.GetTimeExtent();
    Console.WriteLine($"Displaying data between {viewTimeExtent?.Start} and {viewTimeExtent?.End}");
}
```
