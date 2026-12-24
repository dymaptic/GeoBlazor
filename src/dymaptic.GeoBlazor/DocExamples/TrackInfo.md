## Style the previous observations

<!-- key: dymaptic.GeoBlazor.Model.TrackInfo#property:PreviousObservations#1 hash: 19a31d5a46928c63 -->

```csharp
// ArcGIS: trackInfo.previousObservations = { renderer }. GeoBlazor builds the whole TrackInfo and hands it to
// the layer, which is what publishes it to ArcGIS.
TrackInfo trackInfo = new()
{
    PreviousObservations = new TrackPartInfo
    {
        Renderer = new SimpleRenderer
        {
            Symbol = new SimpleMarkerSymbol
            {
                Style = SimpleMarkerSymbolStyle.Circle,
                Color = new MapColor("blue"),
                Size = new Dimension(10)
            }
        }
    }
};

await layer.SetTrackInfo(trackInfo);
```

## Popup for a track

<!-- key: dymaptic.GeoBlazor.Model.TrackInfo#property:PopupTemplate#1 hash: 4702acba62fe1b9e -->

```csharp
// ArcGIS: layer.trackInfo = { fields, popupTemplate }. GeoBlazor takes the same aggregate fields and popup
// template, with the content items as typed objects.
TrackInfo trackInfo = new()
{
    Fields =
    [
        new AggregateField
        {
            Name = "avg_speed",
            Alias = "Average speed",
            OnStatisticField = "speed",
            StatisticType = AggregateStatisticType.Avg
        },
        new AggregateField { Name = "total_observations", StatisticType = AggregateStatisticType.Count }
    ],
    PopupTemplate = new PopupTemplate
    {
        Content = new PopupTemplateContent
        {
            PopupTemplateContentContentCollection =
            [
                new TextContent { Text = "This track contains <b>{total_observations}</b> features." },
                new TextContent { Text = "The average speed in this track is <b>{avg_speed}</b>." }
            ]
        },
        FieldInfos =
        [
            new FieldInfo { FieldName = "avg_speed", Format = new FieldInfoFormat { DigitSeparator = true, Places = 1 } }
        ]
    }
};

await layer.SetTrackInfo(trackInfo);
```

## Aggregate fields on a track

<!-- key: dymaptic.GeoBlazor.Model.TrackInfo#property:Fields#1 hash: a89898ac90e9b22f -->

```csharp
// ArcGIS: trackInfo.fields = [{ name, statisticType }, { name, onStatisticField, statisticType }]. GeoBlazor
// takes the same AggregateField records.
TrackInfo trackInfo = new()
{
    Fields =
    [
        new AggregateField { Name = "total_observations", StatisticType = AggregateStatisticType.Count },
        new AggregateField
        {
            Name = "AVG_speed",
            OnStatisticField = "speed",
            StatisticType = AggregateStatisticType.Avg
        }
    ]
};

await layer.SetTrackInfo(trackInfo);
```

## Style the latest observations

<!-- key: dymaptic.GeoBlazor.Model.TrackInfo#property:LatestObservations#1 hash: eb3eb5b04554a71f -->

```csharp
// ArcGIS: trackInfo.latestObservations = { renderer }. GeoBlazor takes the same part-level renderer.
TrackInfo trackInfo = new()
{
    LatestObservations = new TrackPartInfo
    {
        Renderer = new SimpleRenderer
        {
            Symbol = new SimpleMarkerSymbol
            {
                Style = SimpleMarkerSymbolStyle.Circle,
                Color = new MapColor("red"),
                Size = new Dimension(10)
            }
        }
    }
};

await layer.SetTrackInfo(trackInfo);
```

## Style the lines that join observations

<!-- key: dymaptic.GeoBlazor.Model.TrackInfo#property:TrackLines#1 hash: f78064f7a74d5695 -->

```csharp
// ArcGIS: trackInfo.trackLines = { renderer }. GeoBlazor takes the same part-level renderer.
TrackInfo trackInfo = new()
{
    TrackLines = new TrackPartInfo
    {
        Renderer = new SimpleRenderer
        {
            Symbol = new SimpleLineSymbol { Color = new MapColor("green"), Width = new Dimension(2) }
        }
    }
};

await layer.SetTrackInfo(trackInfo);
```
