## Attachment element in a form template

<!-- key: dymaptic.GeoBlazor.Components.AttachmentElement#class:AttachmentElement#1 hash: 67d6d9cdf9fc6b04 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0">
    <FormTemplate Title="Tree inspection" Description="Attach tree info">
        @* ArcGIS passes elements: [attachmentElement]. GeoBlazor renders each element as a child. *@
        <AttachmentElement Label="Tree images"
                           AttachmentKeyword="treeKeyword"
                           DisplayFilename="true"
                           MinAttachmentCount="1"
                           MaxAttachmentCount="5">
            <ImageInput InputMethod="InputMethod.Upload" MaxImageSize="800" />
        </AttachmentElement>
    </FormTemplate>
</FeatureLayer>
```

## File name expression

<!-- key: dymaptic.GeoBlazor.Components.AttachmentElement#property:FilenameExpression#1 hash: c1cc44052f6972a8 -->

```razor
@* FilenameExpression is an Arcade expression; the sample wraps it in a JavaScript template literal to
   build the string. Left unset, ArcGIS and GeoBlazor generate a name from attachmentKeyword and a
   timestamp, for example tree_canopy_20240610123045. *@
<AttachmentElement Label="Tree canopy"
                   AllowUserRename="false"
                   AttachmentKeyword="tree_canopy"
                   DisplayFilename="true"
                   UseOriginalFilename="false"
                   FilenameExpression="StandardizeFilename($formElement.attachmentKeyword)">
    <ImageInput InputMethod="InputMethod.Upload" MaxImageSize="800" />
</AttachmentElement>
```
