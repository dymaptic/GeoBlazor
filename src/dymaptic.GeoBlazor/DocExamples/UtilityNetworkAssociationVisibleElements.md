## Configure visible elements settings

<!-- key: dymaptic.GeoBlazor.Components.UtilityNetworkAssociationVisibleElements#class:UtilityNetworkAssociationVisibleElements#1 hash: 51b93009b52cc9d6 -->

```csharp
// GeoBlazor: Create UtilityNetworkAssociationVisibleElements with configured settings panes.
var visibleElements = new UtilityNetworkAssociationVisibleElements(
    connectivityAssociationsSettings: new VisibleElementsSettingsPane
    {
        ArrowsToggle = false,
        CapSelect = false,
        ColorPicker = true,
        StylePicker = true,
        WidthInput = true
    },
    maxAllowableAssociationsSlider: false,
    structuralAttachmentAssociationsSettings: new VisibleElementsSettingsPane
    {
        ArrowsToggle = false,
        CapSelect = false,
        ColorPicker = true,
        StylePicker = true,
        WidthInput = true
    }
);
```
