## Multiple attachment input types

<!-- key: dymaptic.GeoBlazor.Components.AttachmentInput#class:AttachmentInput#1 hash: f9176769cbe825ad -->

```csharp
// ArcGIS lists the inputs in inputTypes. GeoBlazor takes the same collection as a parameter; each input
// is a component, so building the list in code is the shorter form.
List<MapComponent> inputTypes =
[
    new DocumentInput(maxFileSize: 500),
    new AudioInput(inputMethod: InputMethod.Any, maxDuration: 30),
    new ImageInput(inputMethod: InputMethod.Upload, maxImageSize: 800),
    new VideoInput(inputMethod: InputMethod.Any, maxDuration: 90)
];

var attachmentInput = new AttachmentInput
{
    // Associates every existing attachment with this element.
    AttachmentAssociationType = AttachmentAssociationType.Any,
    InputTypes = inputTypes
};
```
