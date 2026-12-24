## Binary color and size slider style

<!-- key: dymaptic.GeoBlazor.Components.BinaryColorSizeSliderStyle#class:BinaryColorSizeSliderStyle#1 hash: 6bce9758b6517cc7 -->

```razor
@* ArcGIS assigns sliderStyle from the class break symbol colors. GeoBlazor renders the style as a child
   of the slider widget. *@
<BinaryColorSizeSliderWidget Min="0" Max="100">
    <BinaryColorSizeSliderStyle TrackAboveFillColor="@(new MapColor(149, 149, 149))"
                                TrackBackgroundColor="@(new MapColor(224, 224, 224))"
                                TrackBelowFillColor="@(new MapColor(149, 149, 149))" />
</BinaryColorSizeSliderWidget>
```
