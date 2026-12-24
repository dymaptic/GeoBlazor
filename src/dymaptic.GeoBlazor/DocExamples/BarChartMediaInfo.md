## Bar chart in a popup

<!-- key: dymaptic.GeoBlazor.Components.BarChartMediaInfo#class:BarChartMediaInfo#1 hash: 7a579f88ee99cee8 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/BlockGroups/FeatureServer/0">
    <PopupTemplate Title="@("Block group counts")">
        @* ArcGIS passes mediaInfos: [barChart]. GeoBlazor renders the media info as a child of MediaContent.
           The sample leaves the field list and colors as placeholders; use your layer's fields. *@
        <MediaContent>
            <BarChartMediaInfo Title="@("<b>Count by type</b>")" Caption="Per block">
                <ChartMediaInfoValue Fields="@(new[] { "TYPE_A", "TYPE_B" })"
                                     TooltipField="TYPE_A"
                                     Colors="@(new[] { new MapColor(220, 123, 4, 1), new MapColor(229, 80, 53, 1) })" />
            </BarChartMediaInfo>
        </MediaContent>
    </PopupTemplate>
</FeatureLayer>
```
