## Video element with extent georeference

<!-- key: dymaptic.GeoBlazor.Components.VideoElement#class:VideoElement#1 hash: c86f27c765e345b5 -->

```razor
@* Create a video element positioned on the map using an extent *@
<MediaLayer Title="2017 Hurricanes and Aerosols Simulation"
            Copyright="NASA's Goddard Space Flight Center">
    <VideoElement>
        <VideoElementVideo VideoElementVideoString="https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/videos/hurricanes_aerosol-aug.mp4" />
        <ExtentAndRotationGeoreference>
            <Extent Xmin="-150" Ymin="1" Xmax="20" Ymax="80">
                <SpatialReference Wkid="4326" />
            </Extent>
        </ExtentAndRotationGeoreference>
    </VideoElement>
</MediaLayer>
```

## Video element in media layer

<!-- key: dymaptic.GeoBlazor.Components.VideoElement#property:Video#1 hash: 1ecd221ee44869ab -->

```razor
<MediaLayer Title="2017 Hurricanes and Aerosols Simulation"
            Copyright="NASA's Goddard Space Flight Center">
    <VideoElement>
        <VideoElementVideo VideoElementVideoString="https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/videos/hurricanes_aerosol-aug.mp4" />
        <ExtentAndRotationGeoreference>
            <Extent Xmin="-150" Ymin="1" Xmax="20" Ymax="80">
                <SpatialReference Wkid="4326" />
            </Extent>
        </ExtentAndRotationGeoreference>
    </VideoElement>
</MediaLayer>
```
