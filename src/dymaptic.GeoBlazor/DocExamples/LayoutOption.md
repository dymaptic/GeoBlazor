## Print layout options

<!-- key: dymaptic.GeoBlazor.Components.LayoutOption#class:LayoutOption#1 hash: eeada60fe3c4458d -->

```csharp
// ArcGIS sets the same fields on a LayoutOption; elementOverrides stays JSON, keyed by the
// element name a print service template declares.
var layoutOptions = new LayoutOption(
    titleText: "My Print",
    authorText: "Sam",
    copyrightText: "My Company",
    scalebarUnit: ScalebarUnit.Miles,
    customTextElements:
    [
        new Dictionary<string, string> { ["description"] = "My description" },
        new Dictionary<string, string> { ["location"] = "My Location" },
        new Dictionary<string, string> { ["date"] = "11/11/2020, 11:11:20 AM" }
    ],
    elementOverrides: """{"North Arrow": {"visible": true}}""");

// The print template carries the layout options.
await printTemplate.SetLayoutOptions(layoutOptions);
```
