## GeotriggerNotificationOptions

<!-- key: dymaptic.GeoBlazor.Options.GeotriggerNotificationOptions#class:GeotriggerNotificationOptions#1 hash: 883ad2467f4817db -->

```csharp
var notificationOptions = new GeotriggerNotificationOptions(
    ExpressionInfo: new GeotriggersInfoExpressionInfo(
        Title: "Notice",
        Expression: "'You have entered' + $fencefeature.AREA_NAME"),
    RequestedActions: ["showMessage"]);
```
