## Hide graphics change

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkTraceAnalysisWidget#event:HideGraphicsChange#1 hash: 7ffb30a15b7a027d -->

```razor
@* ArcGIS listens for arcgisHideGraphicsChange. GeoBlazor exposes the same event as OnHideGraphicsChange. *@
<UtilityNetworkTraceAnalysisWidget OnHideGraphicsChange="OnHideGraphicsChange" />

@code {
    private void OnHideGraphicsChange(bool hideGraphics)
    {
        Console.WriteLine(hideGraphics);
    }
}
```

## Trace location selection ends

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkTraceAnalysisWidget#event:TraceLocationSelectEnd#1 hash: 719eb8707d9327c1 -->

```razor
<UtilityNetworkTraceAnalysisWidget OnTraceLocationSelectEnd="OnSelectEnd" />

@code {
    private void OnSelectEnd()
    {
        Console.WriteLine("Selection finished!");
    }
}
```

## Cancel a trace location selection

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkTraceAnalysisWidget#event:TraceLocationSelectStart#1 hash: 7e38ed875f67ed79 -->

```razor
@* ArcGIS calls event.preventDefault() in the listener. GeoBlazor's OnTraceLocationSelectStart takes no event
   argument, so canceling means not calling the widget's own selection flow. *@
<UtilityNetworkTraceAnalysisWidget OnTraceLocationSelectStart="OnSelectStart" />

@code {
    private void OnSelectStart()
    {
        Console.WriteLine("Selection started.");
    }
}
```

## Hold the selection cancel callback

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkTraceAnalysisWidget#event:TraceLocationSelectStart#2 hash: e07004d578f510ca -->

```csharp
// ArcGIS keeps the event's cancelSelect callback to stop the selection later. GeoBlazor's start event carries
// no callback, so the same effect comes from its BeforeTraceLocationSelectStart hook.
traceWidget.OnBeforeTraceLocationSelectStart = async () =>
{
    await Task.Delay(3000);

    // Returning from the hook completes the widget's pre-selection work.
};
```

## Trace result cleared

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkTraceAnalysisWidget#event:TraceResultClear#1 hash: 15e2901eaf9712f5 -->

```razor
<UtilityNetworkTraceAnalysisWidget OnTraceResultClear="OnResultClear" />

@code {
    private void OnResultClear()
    {
        Console.WriteLine("Trace result was cleared.");
    }
}
```

## Trace result features ready

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkTraceAnalysisWidget#event:TraceResultFeaturesReady#1 hash: 691866ecb81aff75 -->

```csharp
// ArcGIS reads traceElement.traceResultFeatures inside the event. GeoBlazor exposes the same value on the widget.
traceWidget.OnTraceResultFeaturesReady = () =>
{
    Console.WriteLine(traceWidget.TraceResultFeatures);

    return Task.CompletedTask;
};
```

## Before the selection starts

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkTraceAnalysisWidget#parameter:OnBeforeTraceLocationSelectStart#1 hash: b3677971bb71ea4e -->

```csharp
// The widget runs this hook before it starts selecting trace locations.
traceWidget.OnBeforeTraceLocationSelectStart = () => DoAsyncWork();
```

## Disable the result highlight

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkTraceAnalysisWidget#property:DisableHighlightFeatureResults#1 hash: f477c1c41c2e8581 -->

```razor
<MapView ItemId="471eb0bf37074b1fbb972b1da70fb310">
    <Map />
    <UtilityNetworkTraceAnalysisWidget DisableHighlightFeatureResults="true" />
</MapView>
```

## Hide the feature results

<!-- key: dymaptic.GeoBlazor.Components.Widgets.UtilityNetworkTraceAnalysisWidget#property:HideFeatureResults#1 hash: 285d07f783d91689 -->

```razor
<MapView ItemId="471eb0bf37074b1fbb972b1da70fb310">
    <Map />
    <UtilityNetworkTraceAnalysisWidget HideFeatureResults="true" />
</MapView>
```
