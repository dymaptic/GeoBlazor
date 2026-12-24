## Number format on a field info

<!-- key: dymaptic.GeoBlazor.Components.FieldInfoFormat#class:FieldInfoFormat#1 hash: 57fa2bc447abf773 -->

```csharp
// ArcGIS autocasts format to FieldInfo.Format; GeoBlazor passes a FieldInfoFormat.
var fieldInfo = new FieldInfo(
    FieldName: "PROMINENCE_ft",
    Label: "Prominence (feet)",
    Format: new FieldInfoFormat(places: 0, digitSeparator: true));
```

## Time zone suffix on a date field

<!-- key: dymaptic.GeoBlazor.Components.FieldInfoFormat#property:DateFormat#1 hash: 3c91dd13c275d940 -->

```csharp
// ArcGIS builds the suffix with an Arcade expression, because date fields show in the view's
// time zone. GeoBlazor passes the same expressionInfos and fieldInfos to the template.
layer.PopupTemplate = new PopupTemplate(
    title: "Display time zones",
    content: new Content[] { new FieldsContent() },
    fieldInfos: [new FieldInfo(FieldName: "expression/date-with-time-zone-suffix")],
    expressionInfos:
    [
        new PopupExpressionInfo("Text($feature.date_Field, \"M/D/Y, h:mm A ZZZZ\")",
            "date-with-time-zone-suffix")
    ]);
```

## Time zone suffix as popup content

<!-- key: dymaptic.GeoBlazor.Components.FieldInfoFormat#property:DateFormat#2 hash: acb4775fcec2c1a9 -->

```csharp
// ArcGIS: content: [{ type: "expression", expressionInfo: { … } }].
// GeoBlazor renders an ExpressionContent for the same element.
layer.PopupTemplate = new PopupTemplate(
    title: "Display time zones",
    content: new Content[]
    {
        new ExpressionContent(new ElementExpressionInfo(
            "return { type: 'text', text: Text($feature.date_Field, \"M/D/Y, h:mm A ZZZZ\") }"))
    });
```

## Time zone suffix on a timestamp-offset field

<!-- key: dymaptic.GeoBlazor.Components.FieldInfoFormat#property:DateFormat#3 hash: 8cc7a57d65281c57 -->

```csharp
// A timestamp-offset field carries its own offset, so the expression writes the suffix itself.
layer.PopupTemplate = new PopupTemplate(
    title: "Display time zones",
    content: new Content[] { new FieldsContent() },
    fieldInfos: [new FieldInfo(FieldName: "expression/TSO-from-server")],
    expressionInfos:
    [
        new PopupExpressionInfo("Text($feature.TimestampOffset_Field, \"M/D/Y, h:mm A ZZZZ\")",
            "TSO-from-server")
    ]);
```

## Timestamp-offset suffix as popup content

<!-- key: dymaptic.GeoBlazor.Components.FieldInfoFormat#property:DateFormat#4 hash: 566805b7ee984691 -->

```csharp
layer.PopupTemplate = new PopupTemplate(
    title: "Display time zones",
    content: new Content[]
    {
        new ExpressionContent(new ElementExpressionInfo(
            "return { type: 'text', text: Text($feature.TimestampOffset_Field, \"M/D/Y, h:mm A ZZZZ\") }"))
    });
```

## Timestamp-offset suffix in the view's time zone

<!-- key: dymaptic.GeoBlazor.Components.FieldInfoFormat#property:DateFormat#5 hash: 8a404b6c988a43c3 -->

```csharp
// ArcGIS: ChangeTimeZone(…) rewrites the offset to the view's zone before Text(…) formats it.
layer.PopupTemplate = new PopupTemplate(
    title: "Display time zones",
    content: new Content[] { new FieldsContent() },
    fieldInfos: [new FieldInfo(FieldName: "expression/TSO-matching-view-tz")],
    expressionInfos:
    [
        new PopupExpressionInfo(
            "Text(ChangeTimeZone($feature.TimestampOffset_Field, GetEnvironment().timeZone), \"M/D/Y, h:mm A ZZZZ\")",
            "TSO-matching-view-tz")
    ]);
```

## View-time-zone suffix as popup content

<!-- key: dymaptic.GeoBlazor.Components.FieldInfoFormat#property:DateFormat#6 hash: 131cbb2ff3730b6b -->

```csharp
layer.PopupTemplate = new PopupTemplate(
    title: "Display time zones",
    content: new Content[]
    {
        new ExpressionContent(new ElementExpressionInfo(
            "return { type: \"text\", text: Text(ChangeTimeZone($feature.TimestampOffset_Field, GetEnvironment().timeZone), \"M/D/Y, h:mm A ZZZZ\") }"))
    });
```
