## Filter device locations with an Arcade expression

<!-- key: dymaptic.GeoBlazor.Components.DeviceLocationFeed#class:DeviceLocationFeed#1 hash: e55b8b5e2ae20074 -->

```csharp
// ArcGIS: new DeviceLocationFeed({ filterExpression: { title, expression } }), where the expression autocasts
// to an ExpressionInfo. GeoBlazor takes that same expression as a record.
var feed = new DeviceLocationFeed
{
    FilterExpression = new GeotriggersInfoExpressionInfo(
        Expression: "return $locationupdate.horizontalaccuracy <= 20",
        Title: "Location filter")
};
```
