## Restrict the print formats

<!-- key: dymaptic.GeoBlazor.Components.PrintViewModel#property:AllowedFormats#1 hash: fd486c910769c19e -->

```razor
@* ArcGIS sets print.viewModel.allowedFormats; GeoBlazor takes the same list on the widget,
   whose print service URL is a parameter too. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <PrintWidget PrintServiceUrl="@_printServiceUrl"
                 AllowedFormats="@_allowedFormats"
                 Position="OverlayPosition.TopRight" />
</MapView>

@code {
    private const string _printServiceUrl =
        "https://utility.arcgisonline.com/arcgis/rest/services/Utilities/PrintingTools/GPServer/Export%20Web%20Map%20Task";

    private readonly PrintFormat[] _allowedFormats =
        [PrintFormat.Jpg, PrintFormat.Png8, PrintFormat.Png32];
}
```

## Restrict the print layouts

<!-- key: dymaptic.GeoBlazor.Components.PrintViewModel#property:AllowedLayouts#1 hash: 68f51e4820a02464 -->

```csharp
// ArcGIS: print.viewModel.allowedLayouts = ["a3-landscape", "a3-portrait"].
var printViewModel = new PrintViewModel
{
    AllowedLayouts = [PrintLayout.A3Landscape, PrintLayout.A3Portrait]
};
```

## Custom text elements per template

<!-- key: dymaptic.GeoBlazor.Components.PrintViewModel#property:TemplateCustomTextElements#1 hash: a5b318608e81ce6a -->

```csharp
// ArcGIS keys the elements by template name, each with a list of name/value pairs.
var printViewModel = new PrintViewModel(
    printServiceUrl: "",
    templateCustomTextElements: new Dictionary<string, IReadOnlyList<Dictionary<string, string>>>
    {
        ["Portrait_TextElements"] =
        [
            new Dictionary<string, string> { ["headquarters"] = "Tampa, Florida" },
            new Dictionary<string, string> { ["division"] = "NFC South" },
            new Dictionary<string, string> { ["founded"] = "1976" }
        ]
    });
```

## Templates the print service offers

<!-- key: dymaptic.GeoBlazor.Components.PrintViewModel#property:TemplatesInfo#1 hash: 9b15e16d876994ab -->

```csharp
// ArcGIS reads print.viewModel.templatesInfo; GeoBlazor has the awaited getter.
TemplatesInfo? templatesInfo = await printViewModel.GetTemplatesInfo();
```
