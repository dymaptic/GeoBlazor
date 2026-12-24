## ToMilliseconds

<!-- key: dymaptic.GeoBlazor.Components.TimeInterval#method:ToMilliseconds#1 hash: a862613a5b78645a -->

```csharp
var interval = new TimeInterval(unit: TemporalTime.Days, value: 5);
// ToMilliseconds is not exposed in GeoBlazor; calculate using TimeSpan instead
var timeSpan = TimeSpan.FromDays(5);
var milliseconds = timeSpan.TotalMilliseconds;
Console.WriteLine($"Five days is equivalent to {milliseconds:N0} milliseconds.");
```

## Unit property

<!-- key: dymaptic.GeoBlazor.Components.TimeInterval#property:Unit#1 hash: b4e071240baf6abb -->

```csharp
var featureLayer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Earthquakes_Since1970/MapServer/0");
await featureLayer.Load();

TimeInfo? timeInfo = await featureLayer.GetTimeInfo();
if (timeInfo?.Interval is not null)
{
    Console.WriteLine($"The layer's time interval is {timeInfo.Interval.Value} {timeInfo.Interval.Unit}");
}
```

## Value property

<!-- key: dymaptic.GeoBlazor.Components.TimeInterval#property:Value#1 hash: 8f6bf09d980d78fe -->

```csharp
var featureLayer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Earthquakes_Since1970/MapServer/0");
await featureLayer.Load();

TimeInfo? timeInfo = await featureLayer.GetTimeInfo();
if (timeInfo?.Interval is not null)
{
    Console.WriteLine($"The layer's time interval is {timeInfo.Interval.Value} {timeInfo.Interval.Unit}");
}
```
