## Popup title

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#class:PopupTemplate#1 hash: e3d41a731a0b43ed -->

```razor
@* The title accepts the same attribute placeholders as ArcGIS, so it fills from the clicked feature. *@
<PopupTemplate Title="Marriage in {COUNTY} County {CENSUS_TRACT}" />
```

## HTML content with field references

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#class:PopupTemplate#2 hash: 18f45e8dd17ed1d4 -->

```csharp
// A string content is read as HTML, and the field placeholders fill from the clicked feature.
var popupTemplate = new PopupTemplate
{
    Content = "<p>From 2017 to 2021, <b>{MARRIEDRATE}%</b> of the population in {CENSUS_TRACT} were married.</p>"
        + "<ul><li>{MARRIED_CY} people were married.</li>"
        + "<li>{NEVMARR_CY} people had never married.</li>"
        + "<li>{DIVORCD_CY} people were divorced.</li></ul>"
};
```

## Show a subset of fields

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#property:FieldInfos#1 hash: ca0f19bdc0246791 -->

```csharp
// ArcGIS autocasts content of type "fields" into a FieldsContent. GeoBlazor names it, and the field
// infos live on the content rather than on the template.
var popupTemplate = new PopupTemplate
{
    Title = "{NAME} in {COUNTY}",
    OutFields = ["*"],
    Content = new PopupTemplateContent
    {
        PopupTemplateContentContentCollection =
        [
            new FieldsContent
            {
                FieldInfos =
                [
                    new FieldInfo(FieldName: "B12001_calc_pctMarriedE", Label: "Married %"),
                    new FieldInfo(FieldName: "B12001_calc_numMarriedE", Label: "People Married")
                ]
            }
        ]
    }
};
```

## Field formatting

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#property:FieldInfos#2 hash: 34b7b0138c2b8099 -->

```csharp
// A FieldInfo carries its own format, which is where the digit separator and the decimal places go.
var popupTemplate = new PopupTemplate
{
    Title = "{NAME} in {COUNTY}",
    OutFields = ["*"],
    Content = "Census data indicates that {B12001_calc_numMarriedE} people were married in {NAME}, "
        + "{COUNTY}. The overall percentage of married people is {B12001_calc_pctMarriedE}%.",
    FieldInfos =
    [
        new FieldInfo(FieldName: "B12001_calc_pctMarriedE"),
        new FieldInfo(FieldName: "B12001_calc_numMarriedE",
            Format: new FieldInfoFormat { Places = 0, DigitSeparator = true })
    ]
};
```

## Content from an Arcade expression

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#property:ExpressionInfos#2 hash: e91f9a0eb44b1faf -->

```csharp
// The expression is named, and the content refers to it as expression/<name>.
var popupTemplate = new PopupTemplate
{
    Content = "{expression/per-total}% of people in this boundary have a college education.",
    ExpressionInfos =
    [
        new PopupExpressionInfo(name: "per-total",
            expression: "Round((($feature.bachelor + $feature.master + $feature.doctorate) / "
                + "$feature.TOT_POP) * 100, 2)")
    ]
};
```

## Two expressions in a field table

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#property:ExpressionInfos#1 hash: 4b4155766f05017e -->

```csharp
// Both expressions are named first, and the field content then refers to them by name.
var popupTemplate = new PopupTemplate
{
    Content = new PopupTemplateContent
    {
        PopupTemplateContentContentCollection =
        [
            new FieldsContent
            {
                FieldInfos =
                [
                    new FieldInfo(FieldName: "expression/college"),
                    new FieldInfo(FieldName: "expression/nocollege")
                ]
            }
        ]
    },
    ExpressionInfos =
    [
        new PopupExpressionInfo(name: "college", title: "Completed a college degree",
            expression: "$feature.bachelor + $feature.master + $feature.doctorate"),
        new PopupExpressionInfo(name: "nocollege", title: "Did not complete a college degree",
            expression: "$feature.elementary + $feature.middle + $feature.highschool "
                + "+ $feature.somecollege")
    ]
};
```

## Overwrite the popup's actions

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#property:OverwriteActions#1 hash: 692868775c1b6c65 -->

```csharp
// The template's own actions replace the ones the Popup would otherwise show.
popupTemplate.OverwriteActions = true;
```

## Add an action to the template

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#property:Actions#1 hash: b45859c2c378022c -->

```razor
@* ArcGIS pushes an ActionButton onto popupTemplate.actions and handles trigger-action on the view's
   popup. GeoBlazor declares the action on the template and raises OnTriggerAction on the popup. *@
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3">
    <PopupTemplate Title="{STATE}">
        <ActionButton Title="Zoom out" Icon="magnifying-glass" ActionId="zoom-out" />
    </PopupTemplate>
</FeatureLayer>
<PopupWidget OnTriggerAction="OnTriggerAction" />

@code {
    private async Task OnTriggerAction(LayerListTriggerActionEvent actionEvent)
    {
        if (actionEvent.Action.ActionId != "zoom-out")
        {
            return;
        }

        // Zoom out two levels from the current view.
        await view.GoTo(new CenterOptions3D(center: await view.GetCenter(),
            zoom: (await view.GetZoom()) - 2));
    }
}
```

## Popup template on a sublayer

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#property:OutFields#1 hash: 8a47737135b9e2d8 -->

```csharp
// ArcGIS writes the template inline on the sublayer, with a function for content. GeoBlazor takes the
// same title and out fields, and the content is a string or a function on the template.
var sublayer = new Sublayer(sublayerId: 2, visible: true)
{
    PopupTemplate = new PopupTemplate(title: "{state_name} Population", outFields: ["*"])
};
```

## Return the geometry with the popup

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupTemplate#property:ReturnGeometry#1 hash: 394fe7756f6d6acd -->

```csharp
// With returnGeometry on, the clicked feature carries its geometry, so a selected feature can be
// measured or zoomed to.
popupTemplate.ReturnGeometry = true;
```
