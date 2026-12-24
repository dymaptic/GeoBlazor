## Expression that controls a form element

<!-- key: dymaptic.GeoBlazor.Components.FormExpressionInfo#property:Expression#1 hash: c08d584f76e49835 -->

```csharp
// ArcGIS: expressionInfo.expression = "IIF(…)". GeoBlazor has the same property, plus an awaited
// setter that also pushes the new value to the JavaScript form.
await expressionInfo.SetExpression("IIF(DateDiff(Now(), $feature.incident_date, 'hours') < 24)");
```
