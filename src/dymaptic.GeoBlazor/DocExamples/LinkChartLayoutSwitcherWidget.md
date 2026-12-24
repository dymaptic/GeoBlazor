## Layout switched

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartLayoutSwitcherWidget#event:SwitchLayout#1 hash: 2ad9b729650d7b7b -->

```razor
@* ArcGIS listens for arcgisSwitchLayout. GeoBlazor raises OnSwitchLayout once the switch finishes. *@
<LinkChartLayoutSwitcherWidget OnSwitchLayout="OnSwitchLayout" />

@code {
    private void OnSwitchLayout(object newLayout)
    {
        Console.WriteLine("Layout Switched");
    }
}
```
