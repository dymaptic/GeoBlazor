## Honor the sequence of edits

<!-- key: dymaptic.GeoBlazor.Options.ServiceEditOptions#property:HonorSequenceOfEdits#1 hash: 05d0ddaf729d7d09 -->

```csharp
// Two edits in one object run in an undefined order. Two objects, applied in order, guarantee the order.
var options = new ServiceEditOptions { HonorSequenceOfEdits = true };

foreach (EditingEdits edits in orderedEdits)
{
    await featureLayer.ApplyEditsGenerated(edits, options);
}
```
