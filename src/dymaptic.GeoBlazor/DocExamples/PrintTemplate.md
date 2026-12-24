## Print template with charts

<!-- key: dymaptic.GeoBlazor.Components.PrintTemplate#property:IncludeCharts#1 hash: 7025a88d6c802378 -->

```csharp
// The chart frames are named by the print service layout, so elementOverrides stays JSON.
var template = new PrintTemplate(
    // No A4-with-chart layout value exists; the chart frames alone decide what the service prints.
    layout: PrintLayout.A4Portrait,
    format: PrintFormat.Png32,
    includeCharts: true,
    layoutOptions: new LayoutOption(
        elementOverrides: """
            {"line_chart_frame_1":{"sourceLayerId":"188dad6022b4-layer-2","sourceChartId":"Chart 168786106706"},
             "bar_chart_frame_2":{"sourceLayerId":"188dad6022b4-layer-2","sourceChartId":"Chart 168786109405"}}
            """));
```

## Print with the user's own layout item

<!-- key: dymaptic.GeoBlazor.Components.PrintTemplate#property:LayoutItem#1 hash: 7514977a544bff86 -->

```csharp
// ArcGIS passes the layout item to the template, and the print parameters carry the template.
var item = new PortalItem(portalItemId: "affa021c51944b5694132b2d61fe1057");

var template = new PrintTemplate(layoutItem: item);
var parameters = new PrintParameters(Template: template);
```

## Print template with a report

<!-- key: dymaptic.GeoBlazor.Components.PrintTemplate#property:Report#1 hash: d900f58f7e710253 -->

```csharp
// ArcGIS: { layout: "A4 Landscape", report: "Theme Parks A4 Landscape", format: "pdf" }.
// GeoBlazor's PrintReportTemplate enum lists the service report templates it models.
var template = new PrintTemplate(
    layout: PrintLayout.A4Landscape,
    report: PrintReportTemplate.PagePerFeatureLetterAnsiALandscape,
    format: PrintFormat.Pdf);
```

## Print template from a report item

<!-- key: dymaptic.GeoBlazor.Components.PrintTemplate#property:ReportItem#1 hash: 4d9f4ec05e7cd92d -->

```csharp
// The report item is a portal item that holds the report definition.
var template = new PrintTemplate(
    layout: PrintLayout.MapOnly,
    format: PrintFormat.Pdf,
    reportItem: new PortalItem(portalItemId: "9a7aefd5bcd24bf7891264e0c5ecgbb8"));
```

## Report options on a print template

<!-- key: dymaptic.GeoBlazor.Components.PrintTemplate#property:ReportOptions#1 hash: e4501b0ebe6964c3 -->

```csharp
// Report section overrides are keyed by the section names the report template declares, so
// GeoBlazor carries them as an object the print service reads back.
var reportOptions = new Dictionary<string, object>
{
    ["reportSectionOverrides"] = new Dictionary<string, object>
    {
        ["Related Report"] = new Dictionary<string, object>
        {
            ["relatedId"] = "R0L1Parks_ReportL0_ReportBase",
            ["sourceId"] = "18a86753b0-layer-2"
        }
    }
};

var template = new PrintTemplate(
    layout: PrintLayout.A4Landscape,
    report: PrintReportTemplate.PagePerFeatureLetterAnsiALandscape,
    format: PrintFormat.Pdf,
    reportOptions: reportOptions);
```
