## Custom popup content from markup

<!-- key: dymaptic.GeoBlazor.Components.CustomContent#class:CustomContent#1 hash: bbb52e743b150622 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0">
    <PopupTemplate Title="{name}">
        @* ArcGIS: new CustomContent({ outFields, creator }). The creator returns the content to draw;
           here it returns markup. *@
        <CustomContent OutFields="@(["*"])" Creator="@_customContentHtml" />
    </PopupTemplate>
</FeatureLayer>

@code {
    private readonly string _customContentHtml = "<b>Custom content</b>";
}
```

## Custom popup content that hosts a widget

<!-- key: dymaptic.GeoBlazor.Components.CustomContent#property:Creator#1 hash: cb758090c9bd9bfe -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0">
    <PopupTemplate>
        @* One creator arm returns a Widget. A widget rendered as a child is the same thing in GeoBlazor. *@
        <CustomContent OutFields="@(["*"])">
            <HomeWidget />
        </CustomContent>
    </PopupTemplate>
</FeatureLayer>
```

## Custom popup content from a query

<!-- key: dymaptic.GeoBlazor.Components.CustomContent#property:Creator#3 hash: 1fbb4b02cfac448e -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

var customContent = new CustomContent();

// ArcGIS: creator(event) queries with event.graphic.geometry and returns the query's promise.
// GeoBlazor: the same creator as a delegate, returning the content once the query resolves.
customContent.Creator = PopupTemplateContentCreator.FromFunction(async creatorEvent =>
{
    var query = new Query
    {
        Geometry = creatorEvent.Graphic.Geometry,
        OutFields = ["*"],
        SpatialRelationship = RestSpatialRelationship.Intersects,
        ReturnGeometry = true
    };

    FeatureSet? featureSet = await layer.QueryFeatures(query);

    return (PopupTemplateContentCreated)string.Join(", ",
        featureSet?.Features.Select(feature => feature.Attributes["NAME"]) ?? []);
});
```

## Clean up after custom popup content

<!-- key: dymaptic.GeoBlazor.Components.CustomContent#property:Destroyer#1 hash: 3b2a21bb1dbd62a0 -->

```csharp
// ArcGIS: destroyer() runs when the content element goes away. GeoBlazor names the same hook OnDestroyer.
var customContent = new CustomContent
{
    OutFields = ["*"],
    OnDestroyer = _ => Task.CompletedTask
};
```
