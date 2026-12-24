## Validate the topology start

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkValidateNetworkTopologyWidget#event:ValidateNetworkTopologyStart#1 hash: 066170a6604da8c7 -->

```razor
@* ArcGIS calls event.preventDefault() in the listener. *@
<UtilityNetworkValidateNetworkTopologyWidget OnValidateNetworkTopologyStart="OnStart" />

@code {
    private void OnStart()
    {
        Console.WriteLine("Validation started.");
    }
}
```

## Before the validation starts

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkValidateNetworkTopologyWidget#parameter:OnBeforeValidateNetworkTopologyStart#1 hash: 0bc77ba7ddfed2e5 -->

```csharp
// The widget runs this hook before validation begins.
topologyWidget.OnBeforeValidateNetworkTopologyStart = () => DoAsyncWork();
```
