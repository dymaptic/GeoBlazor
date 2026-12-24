## Style the previous observations

<!-- key: dymaptic.GeoBlazor.Model.TrackPartInfo#property:Renderer#1 hash: 04467fb473bcd0b0 -->

```csharp
// ArcGIS: layer.trackInfo = { previousObservations: { renderer } }. GeoBlazor builds the same TrackInfo with a
// TrackPartInfo per part, and the renderer's symbol is a typed object rather than an autocast literal.
TrackInfo trackInfo = new()
{
    PreviousObservations = new TrackPartInfo
    {
        Renderer = new SimpleRenderer
        {
            Symbol = new SimpleMarkerSymbol
            {
                Outline = new SimpleLineSymbol
                {
                    Width = new Dimension(0.5),
                    Color = new MapColor("white")
                }
            },
            VisualVariables =
            [
                new ColorVariable
                {
                    Field = "speed",
                    Stops =
                    [
                        new ColorStop(5, new MapColor("red")),
                        new ColorStop(45, new MapColor("green"))
                    ]
                }
            ]
        }
    }
};

await layer.SetTrackInfo(trackInfo);
```

## Hide a part of the track

<!-- key: dymaptic.GeoBlazor.Model.TrackPartInfo#property:Visible#1 hash: 1f63e069326237fa -->

```csharp
// ArcGIS: trackPartInfo.visible = false. GeoBlazor sets the same flag on the part.
trackPartInfo.Visible = false;

await layer.SetTrackInfo(trackInfo);
```

## Turn off track labels but keep the labeling info

<!-- key: dymaptic.GeoBlazor.Model.TrackPartInfo#property:LabelsVisible#1 hash: d5cd2d924c16a740 -->

```csharp
// ArcGIS: layer.trackInfo.clone(), flip labelsVisible, assign it back. A GeoBlazor record is copied with `with`,
// and the copy is assigned back to the layer.
TrackInfo? trackInfo = await layer.GetTrackInfo();

if (trackInfo?.TrackLines is not null)
{
    TrackInfo updated = trackInfo with
    {
        TrackLines = trackInfo.TrackLines with { LabelsVisible = false }
    };

    await layer.SetTrackInfo(updated);
}
```

## Label the observation count of a track

<!-- key: dymaptic.GeoBlazor.Model.TrackPartInfo#property:LabelingInfo#1 hash: e3b0790ff247cfd6 -->

```csharp
// ArcGIS: layer.trackInfo = { fields, trackLines: { labelingInfo } }. GeoBlazor takes the aggregate fields on
// TrackInfo and the label classes on the track-lines part.
TrackInfo trackInfo = new()
{
    Fields = [new AggregateField { Name = "total_observations", StatisticType = AggregateStatisticType.Count }],
    TrackLines = new TrackPartInfo
    {
        LabelingInfo =
        [
            new LabelClass
            {
                LabelExpressionInfo = new LabelExpressionInfo { Expression = "$feature.total_observations" },
                Symbol = new TextSymbol
                {
                    Color = new MapColor("white"),
                    Font = new MapFont { Size = new Dimension(12) },
                    HaloSize = new Dimension(1),
                    HaloColor = new MapColor("black")
                }
            }
        ]
    }
};

await layer.SetTrackInfo(trackInfo);
```
