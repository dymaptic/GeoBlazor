## Sort by several columns at once

<!-- key: dymaptic.GeoBlazor.Components.ColumnTemplateBase#property:InitialSortPriority#1 hash: a0c19d2d2aa19f91 -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <FeatureLayer @ref="_featureLayer"
                      Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3" />
    </Map>
    @* ArcGIS builds the table in JavaScript against a container div; GeoBlazor renders it inside the view. *@
    @if (_featureLayer is not null)
    {
        <FeatureTableWidget Layers="@([_featureLayer])" MultipleSortEnabled="true">
            <TableTemplate>
                @* Each column template carries its own place in the sort order; 0 sorts first. *@
                <FieldColumnTemplate FieldName="ObjectId" Direction="SortDirection.Asc" InitialSortPriority="1" />
                <FieldColumnTemplate FieldName="Name" Direction="SortDirection.Asc" InitialSortPriority="0" />
                <FieldColumnTemplate FieldName="Status" Direction="SortDirection.Asc" InitialSortPriority="2" />
            </TableTemplate>
        </FeatureTableWidget>
    }
</MapView>

@code {
    private FeatureLayer? _featureLayer;
}
```
