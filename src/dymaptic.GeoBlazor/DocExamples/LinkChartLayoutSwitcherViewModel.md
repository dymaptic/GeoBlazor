## React to a layout switch

<!-- key: dymaptic.GeoBlazor.Components.LinkChartLayoutSwitcherViewModel#event:SwitchLayout#1 hash: f0304a797b8d1fab -->

```razor
@* ArcGIS listens with layoutSwitcher.viewModel.on("switchLayout", …). GeoBlazor raises the
   same notification on the switcher widget itself. *@
<LinkChartLayoutSwitcherWidget OnSwitchLayout="OnSwitchLayout" />

@code {
    private void OnSwitchLayout(object switchEvent)
    {
        // The event argument is the layout the switcher moved to.
    }
}
```
