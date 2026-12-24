## Fence geotrigger

<!-- key: dymaptic.GeoBlazor.Components.FenceGeotrigger#class:FenceGeotrigger#1 hash: ace4dd7768871bea -->

```csharp
var fenceGeotrigger = new FenceGeotrigger(
    name: "Example Geotrigger - Notify when I am within 50m of my target areas.",
    enterExitRule: EnterExitRule.EnterIntersectsAndExitDoesNotIntersect,
    feed: new DeviceLocationFeed(
        new GeotriggersInfoExpressionInfo("return $locationupdate.horizontalaccuracy <= 20",
            Title: "Location filter")),
    fenceNotificationRule: FenceNotificationRule.Enter,
    feedAccuracyMode: FeedAccuracyMode.UseGeometryWithAccuracy,
    fenceParameters: new FeatureFenceParameters(
        BufferDistance: 50,
        FenceSource: new FeatureLayerSource(featureLayerUrl:
            "http://sampleserver6.arcgisonline.com/arcgis/rest/services/Recreation/MapServer/0")),
    notificationOptions: new GeotriggerNotificationOptions(
        new GeotriggersInfoExpressionInfo("'You have entered' + $fencefeature.AREA_NAME",
            Title: "Expression")));
```
