## Alignment

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:Alignment#1 hash: ecc4cbcf8aaf5a41 -->

```csharp
// The popup shows at the bottom right of the selected feature wherever the feature sits on the map.
PopupWidget popup = new()
{
    Alignment = new Alignment(alignmentPopupPositionValue: PopupPositionValue.BottomRight)
};
```

## Dock enabled in markup

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:DockEnabled#1 hash: b955313b55d13af2 -->

```razor
<PopupWidget DockEnabled="true" />
```

## Dock enabled from code

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:DockEnabled#2 hash: 32b80fc0fb8d70ee -->

```csharp
// The popup docks automatically once it is made visible.
popup.DockEnabled = true;
```

## Dock options

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:DockOptions#1 hash: 99a3890d3f66fe19 -->

```csharp
popup.DockOptions = new PopupDockOptions(
    // Disable the dock button so users cannot undock the popup.
    buttonEnabled: false,
    // Dock the popup when the view is 600 by 1000 pixels or smaller.
    breakpoint: new Breakpoint { Width = 600, Height = 1000 });
```

## Heading in markup

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:Heading#1 hash: a64f10d88b739ddf -->

```razor
@* A selected feature's PopupTemplate overrides this heading. *@
<PopupWidget Heading="Population by zip codes in Southern California" />
```

## Heading from code

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:Heading#2 hash: 9155dfbe94f7ff99 -->

```csharp
// A selected feature's PopupTemplate overrides this heading.
popup.Heading = "Population by zip codes in Southern California";
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:HeadingLevel#1 hash: 6d3b75dc662d0ff9 -->

```razor
@* Render the popup heading as a level 3 heading. *@
<PopupWidget Heading="Popup title" HeadingLevel="H3" />
```

## Location at the view center

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:Location#1 hash: c70270b8c1437fee -->

```csharp
// ArcGIS reads viewElement.center. GeoBlazor reads the same center from the view.
popup.Location = view.Center;
popup.Open = true;
```

## Location at a coordinate

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:Location#2 hash: 2fe718d3eb86302c -->

```csharp
// Latitude and longitude only work when the view uses Web Mercator or WGS84.
popup.Location = new Point(longitude: -117.1968, latitude: 34.0571);
popup.Open = true;
```

## Location at a click

<!-- key: dymaptic.GeoBlazor.Components.Widgets.PopupWidget#property:Location#3 hash: 3284e572d40d4aad -->

```razor
@* ArcGIS watches arcgisViewClick with reactiveUtils. GeoBlazor exposes the same click as MapView's OnViewClick. *@
<MapView Longitude="-117.1968" Latitude="34.0571" Zoom="12" OnViewClick="OnMapClick">
    <Map />
</MapView>

@code {
    private void OnMapClick(ClickEvent clickEvent)
    {
        popup.Location = clickEvent.MapPoint;
        popup.Open = true;
    }
}
```
