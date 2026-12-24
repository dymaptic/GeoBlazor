## Sort attachments by name

<!-- key: dymaptic.GeoBlazor.Model.AttachmentQuery#property:OrderByFields#1 hash: 3da2cf963fb92fe0 -->

```csharp
var query = new AttachmentQuery
{
    Where = "1=1",
    OrderByFields = ["ATT_NAME DESC"]
};

// ArcGIS: layer.queryAttachments(query).then(…). GeoBlazor awaits the same call.
Dictionary<string, AttachmentInfo[]>? attachments = await layer.QueryAttachments(query);
```

## Filter by attachment name

<!-- key: dymaptic.GeoBlazor.Model.AttachmentQuery#property:Name#1 hash: 4d19863ab45b9968 -->

```csharp
// ArcGIS: attachmentsWhere: "name = 'ladybug.png'". GeoBlazor: AttachmentQuery.Name filters on the
// same attachment name without writing a where clause.
var query = new AttachmentQuery
{
    Where = "1=1",
    Name = "ladybug.png"
};
```

## Filter by attachment keywords

<!-- key: dymaptic.GeoBlazor.Model.AttachmentQuery#property:Keywords#1 hash: 7562ef894cbd83c7 -->

```csharp
var query = new AttachmentQuery
{
    Where = "1=1",
    Keywords = ["ladybug", "purple"]
};

Dictionary<string, AttachmentInfo[]>? attachments = await layer.QueryAttachments(query);
```

## Attachments where clause

<!-- key: dymaptic.GeoBlazor.Model.AttachmentQuery#property:AttachmentsWhere#1 hash: 830b0254031a5287 -->

```csharp
// AttachmentsWhere filters the attachments themselves; Where filters the features they belong to.
var query = new AttachmentQuery
{
    Where = "1=1",
    AttachmentsWhere = "keywords = 'ladybug, purple'"
};
```
