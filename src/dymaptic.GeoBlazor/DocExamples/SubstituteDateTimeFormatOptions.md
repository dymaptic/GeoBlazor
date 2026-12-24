## SubstituteDateTimeFormatOptions

<!-- key: dymaptic.GeoBlazor.Options.SubstituteDateTimeFormatOptions#class:SubstituteDateTimeFormatOptions#1 hash: bb6e3dd4b242cb12 -->

```csharp
// ArcGIS formats a placeholder with intl.substitute. GeoBlazor has DateTimeFormatOptions but no substitute
// call, so the same date parts are set as a format string.
var dateFormat = new DateTimeFormatOptions { TimeZone = "America/New_York" };

string text = DateTime.Now.ToString("yyyy M d H m", CultureInfo.InvariantCulture);
```
