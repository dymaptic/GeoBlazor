## Geotrigger notification expression

<!-- key: dymaptic.GeoBlazor.Model.GeotriggersInfoExpressionInfo#class:GeotriggersInfoExpressionInfo#1 hash: 55c40935f5bc4f97 -->

```csharp
// ArcGIS: new ExpressionInfo({ title, expression }) for a fence geotrigger's notification.
// GeoBlazor: the same record is GeotriggerNotificationOptions.ExpressionInfo.
var expressionInfo = new GeotriggersInfoExpressionInfo
{
    Title = "Notice",
    Expression = "'You have entered' + $fencefeature.AREA_NAME"
};

var notificationOptions = new GeotriggerNotificationOptions(ExpressionInfo: expressionInfo);
```
