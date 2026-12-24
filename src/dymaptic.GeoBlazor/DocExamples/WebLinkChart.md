## WebLinkChart from portal item

<!-- key: dymaptic.GeoBlazor.Components.WebLinkChart#class:WebLinkChart#1 hash: de27c267c2a53a64 -->

```razor
@* Load a WebLinkChart from a portal item *@
<LinkChartView>
    <WebLinkChart>
        <PortalItem PortalItemId="e691172598f04ea8881cd2a4adaa45ba" />
    </WebLinkChart>
</LinkChartView>
```

## Add records

<!-- key: dymaptic.GeoBlazor.Components.WebLinkChart#parameter:AddRecords.Options#1 hash: 24f59adc2a10e554 -->

```csharp
var newRecords = new[]
{
    new IdTypePair(IdTypePairId: "{A0F6BF5F-6CA8-49CB-B47E-165CEC47CA4E}", TypeName: "Observation")
};

await webLinkChart.AddRecords(newRecords);
```
