## Popup content from a field placeholder

<!-- key: dymaptic.GeoBlazor.Components.PopupTemplateContent#class:PopupTemplateContent#1 hash: 93bc33ce8ed9039e -->

```csharp
// A template string with a field placeholder is the content itself.
var popupTemplate = new PopupTemplate(
    content: new PopupTemplateContent(
        popupTemplateContentString: "{POP_2015} people live in this census tract"));
```

## Popup content from an Arcade expression

<!-- key: dymaptic.GeoBlazor.Components.PopupTemplateContent#class:PopupTemplateContent#2 hash: 6a8a41a4eae97db3 -->

```csharp
// The placeholder names an expression the template declares beside it.
var popupTemplate = new PopupTemplate(
    content: new PopupTemplateContent(
        popupTemplateContentString:
            "{expression/per-total}% of people in this boundary have a college education."),
    expressionInfos:
    [
        new PopupExpressionInfo(
            name: "per-total",
            expression:
                "Round((($feature.bachelor + $feature.master + $feature.doctorate) / $feature.TOT_POP) * 100, 2)")
    ]);
```

## Popup content as a field table

<!-- key: dymaptic.GeoBlazor.Components.PopupTemplateContent#class:PopupTemplateContent#3 hash: 6feea3717bb11af2 -->

```csharp
// One fields content, with a field and an expression value, plus the expression it names.
var popupTemplate = new PopupTemplate(
    title: "College Education in {NAME}",
    content: new PopupTemplateContent(
        popupTemplateContentContentCollection:
        [
            new FieldsContent(
                fieldInfos:
                [
                    new FieldInfo(
                        FieldName: "TOT_POP",
                        Label: "Total population (2023)",
                        Format: new FieldInfoFormat(digitSeparator: true)),
                    new FieldInfo(FieldName: "expression/college")
                ])
        ]),
    expressionInfos:
    [
        new PopupExpressionInfo(
            name: "college",
            title: "Completed a college degree",
            expression: "$feature.bachelor + $feature.master + $feature.doctorate")
    ]);
```

## Popup content mixing fields, text, media and attachments

<!-- key: dymaptic.GeoBlazor.Components.PopupTemplateContent#class:PopupTemplateContent#4 hash: a06cc7030d78a112 -->

```csharp
// ArcGIS autocasts each entry of the content array; GeoBlazor builds one Content per entry.
var popupTemplateContent = new PopupTemplateContent(
    popupTemplateContentContentCollection:
    [
    new FieldsContent(
        fieldInfos:
        [
            new FieldInfo(
                FieldName: "Point_Count",
                Visible: false,
                Label: "Count of Points",
                Format: new FieldInfoFormat(places: 0, digitSeparator: true)),
            new FieldInfo(
                FieldName: "relationships/0/Point_Count_COMMON",
                Visible: true,
                Label: "Sum of species tree count",
                Format: new FieldInfoFormat(places: 0, digitSeparator: true),
                StatisticType: StatisticType.Sum)
        ]),
    new TextContent("There are {Point_Count} trees within census block {BLOCKCE10}"),
    new MediaContent(
        mediaInfos:
        [
            new PieChartMediaInfo(
                title: "<b>Count by type</b>",
                caption: "",
                value: new ChartMediaInfoValue(
                    fields: ["relationships/0/Point_Count_COMMON"],
                    normalizeField: null,
                    tooltipField: "relationships/0/COMMON")),
            new ImageMediaInfo(
                title: "<b>Mexican Fan Palm</b>",
                caption: "tree species",
                value: new ImageMediaInfoValue(
                    sourceURL: "https://www.sunset.com/wp-content/uploads/96006df453533f4c982212b8cc7882f5-800x0-c-default.jpg"))
        ]),
        new AttachmentsContent()
    ]);
```
