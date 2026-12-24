## Search clear event

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#event:SearchClear#1 hash: 8af239d05dc7185b -->

```csharp
var searchViewModel = new SearchViewModel();

// In GeoBlazor, wire up the OnSearchClear event callback
searchViewModel.OnSearchClearFunction = async () =>
{
    Console.WriteLine("Search input textbox was cleared.");
};
```

## Search complete event

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#event:SearchComplete#1 hash: 15d7954511fa387c -->

```csharp
var searchViewModel = new SearchViewModel();

// In GeoBlazor, wire up the OnSearchComplete event callback
searchViewModel.OnSearchCompleteFunction = async (searchResponse) =>
{
    // The results are in the searchResponse parameter
    Console.WriteLine($"Results of the search: {searchResponse}");
};
```

## Search start event

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#event:SearchStart#1 hash: e75eb83d95e632c1 -->

```csharp
var searchViewModel = new SearchViewModel();

// In GeoBlazor, wire up the OnSearchStart event callback
searchViewModel.OnSearchStartFunction = async () =>
{
    Console.WriteLine("Search started.");
};
```

## Select result event

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#event:SelectResult#1 hash: 2eeee2a194e1424e -->

```csharp
var searchViewModel = new SearchViewModel();

// In GeoBlazor, wire up the OnSelectResult event callback
searchViewModel.OnSelectResultFunction = async (selectResultEvent) =>
{
    Console.WriteLine($"The selected search result: {selectResultEvent}");
};
```

## Suggest complete event

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#event:SuggestComplete#1 hash: dd0778384044eefc -->

```csharp
var searchViewModel = new SearchViewModel();

// In GeoBlazor, wire up the OnSuggestComplete event callback
searchViewModel.OnSuggestCompleteFunction = async (suggestResponse) =>
{
    // The results are in the suggestResponse parameter
    Console.WriteLine($"Results of suggest: {suggestResponse}");
};
```

## Suggest start event

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#event:SuggestStart#1 hash: ceef1d3b8bdd9f67 -->

```csharp
var searchViewModel = new SearchViewModel();

// In GeoBlazor, wire up the OnSuggestStart event callback
searchViewModel.OnSuggestStartFunction = async (suggestStartEvent) =>
{
    Console.WriteLine($"suggest-start {suggestStartEvent}");
};
```

## Default symbols

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#property:DefaultSymbols#1 hash: e8afb96660f8513b -->

```csharp
var searchViewModel = new SearchViewModel
{
    DefaultSymbols = new SearchDefaultSymbols(
        point: new PictureMarkerSymbol(
            url: "https://freesvg.org/img/1287178070.png",
            width: new Dimension(24),
            height: new Dimension(24)
        ),
        polygon: new SimpleFillSymbol(
            color: new MapColor(235, 235, 235, 0.4),
            outline: new SimpleLineSymbol(
                color: new MapColor(130, 130, 130, 1),
                width: new Dimension(2)
            )
        ),
        polyline: new SimpleLineSymbol(
            color: new MapColor(130, 130, 130, 1),
            width: new Dimension(2)
        )
    )
};
```

## Sources

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#property:Sources#1 hash: 15fcff954abcc527 -->

```razor
@* Default source when sources is not specified *@
<SearchViewModel>
    <LocatorSearchSource
        Url="https://geocode-api.arcgis.com/arcgis/rest/services/World/GeocodeServer"
        SingleLineFieldName="SingleLine"
        Name="ArcGIS World Geocoding Service"
        Placeholder="Adresse"
        OutFields="@(new[] { "Addr_type" })">
        <PictureMarkerSymbol Url="/images/search/search-symbol-32.png" 
                             Width="@(new Dimension(24))" 
                             Height="@(new Dimension(24))" />
    </LocatorSearchSource>
</SearchViewModel>
```

## Multiple sources

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#property:Sources#2 hash: eaf39a4b17e69813 -->

```razor
@* Example of multiple sources *@
<SearchViewModel>
    <LocatorSearchSource
        Url="https://geocode-api.arcgis.com/arcgis/rest/services/World/GeocodeServer"
        SingleLineFieldName="SingleLine"
        Name="Custom Geocoding Service"
        Placeholder="Search Geocoder"
        MaxResults="3"
        MaxSuggestions="6"
        SuggestionsEnabled="false"
        MinSuggestCharacters="0" />
    <LayerSearchSource
        MaxResults="6"
        MaxSuggestions="6"
        SuggestionsEnabled="true"
        MinSuggestCharacters="0"
        SearchFields="@(new[] { "Email", "URL" })"
        DisplayField="Email"
        ExactMatch="false"
        Name="Point FS"
        Placeholder="example: esri"
        OutFields="@(new[] { "*" })">
        <FeatureLayer Url="https://services.arcgis.com/DO4gTjwJVIJ7O9Ca/arcgis/rest/services/GeoForm_Survey_v11_live/FeatureServer/0"
                      OutFields="@(new[] { "*" })" />
    </LayerSearchSource>
    <LayerSearchSource
        Placeholder="esri"
        Name="A FeatureLayer"
        Prefix=""
        Suffix=""
        MaxResults="1"
        MaxSuggestions="6"
        ExactMatch="false"
        MinSuggestCharacters="0">
        <FeatureLayer OutFields="@(new[] { "*" })" />
    </LayerSearchSource>
</SearchViewModel>
```

## Modifying sources

<!-- key: dymaptic.GeoBlazor.Components.SearchViewModel#property:Sources#3 hash: 06b1f74c75ff83a8 -->

```csharp
// In GeoBlazor, sources is an IReadOnlyList, so to add or modify, create a new list
var currentSources = await searchViewModel.GetSources() ?? [];
var newSources = currentSources.ToList();
newSources.Add(new LocatorSearchSource { Url = "..." });
await searchViewModel.SetSources(newSources);
```
