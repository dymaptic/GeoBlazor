## GlobalIdUsed

<!-- key: dymaptic.GeoBlazor.Options.EditOptions#property:GlobalIdUsed#1 hash: 5110b9c5e864e151 -->

```csharp
// ArcGIS builds a Blob for the attachment. GeoBlazor takes a Stream instead.
var attachment = new Attachment(
    globalId: "8c4d6085-a33c-42a0-8e11-21e9528bca0d",
    contentType: "image/png",
    name: "brokenLight",
    data: new AttachmentData(attachmentDataStream: imageStream));

var edits = new EditingEdits(
    AddAttachments: [new AttachmentEdit(feature: selectedFeature, attachment: attachment)]);

// globalIdUsed has to be true when adding, updating or deleting attachments.
var options = new EditOptions(GlobalIdUsed: true, RollbackOnFailureEnabled: true);

EditsResult? results = await featureLayer.ApplyEditsGenerated(edits, options);
```
