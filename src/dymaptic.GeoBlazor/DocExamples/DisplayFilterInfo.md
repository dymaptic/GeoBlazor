## Pick the active display filter

<!-- key: dymaptic.GeoBlazor.Model.DisplayFilterInfo#property:Mode#1 hash: cdb99cafe6fde041 -->

```razor
@* ArcGIS appends a <calcite-option> per filter and assigns activeFilterId on change. In GeoBlazor the dropdown
   is ordinary Razor markup over the layer's display filters. *@
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/DamageAssessment/FeatureServer/0"
              @ref="_layer" />

<select @onchange="OnFilterChanged">
    @foreach (DisplayFilter filter in _layer?.DisplayFilterInfo?.Filters ?? [])
    {
        <option value="@filter.DisplayFilterId">@filter.Title</option>
    }
</select>

@code {
    private FeatureLayer? _layer;

    private async Task OnFilterChanged(ChangeEventArgs change)
    {
        DisplayFilterInfo? info = _layer?.DisplayFilterInfo;

        if (info is null)
        {
            return;
        }

        // The record is immutable, so the new active filter id is set on a copy.
        await _layer!.SetDisplayFilterInfo(info with { ActiveFilterId = change.Value?.ToString() });
    }
}
```
