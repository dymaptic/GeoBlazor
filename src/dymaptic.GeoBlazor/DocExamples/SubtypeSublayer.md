## One subtype sublayer included

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#class:SubtypeSublayer#1 hash: f28a8aabcf5800ca -->

```razor
@* Only subtype code 14 is drawn; listing sublayers on the group layer leaves the other subtypes out. *@
<SubtypeGroupLayer Url="https://sampleserver7.arcgisonline.com/server/rest/services/UtilityNetwork/NapervilleElectric/FeatureServer/0">
    <SubtypeSublayer SubtypeCode="14" Visible="true">
        <SimpleRenderer>
            <SimpleMarkerSymbol Style="SimpleMarkerSymbolStyle.Circle"
                                Color="@(new MapColor(120, 120, 120, 255))"
                                Size="6" />
        </SimpleRenderer>
    </SubtypeSublayer>
</SubtypeGroupLayer>
```

## Field lookup on a subtype sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#property:FieldsIndex#1 hash: 049e3d839214ce5c -->

```csharp
SubtypeSublayerFieldsIndex fieldsIndex = (await subtypeSublayer.GetFieldsIndex())!;

// The lookup ignores case. ArcGIS returns the Field itself; GeoBlazor types the result as object.
Field? field = await fieldsIndex.Get("someField") as Field;

if (field is not null)
{
    Console.WriteLine(field.Name); // SomeField
}
```

## Form template

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#property:FormTemplate#1 hash: 18617eaba8ddad12 -->

```razor
<SubtypeSublayer SubtypeCode="14">
    @* ArcGIS passes an array of FieldElement objects to the template; here they are children. *@
    <FormTemplate Title="Emergency information"
                  Description="In case of emergency, update any additional information needed">
        <FieldElement FieldName="firstname" Label="First name"
                      Description="First name of emergency contact" />
        <FieldElement FieldName="lastname" Label="Last name"
                      Description="Last name of emergency contact" />
    </FormTemplate>
</SubtypeSublayer>
```

## Count every feature

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#parameter:QueryFeatureCount.Options#1 hash: 1a287906c5343764 -->

```csharp
// No query counts every feature in the layer.
int? count = await sublayer.QueryFeatureCount();

Console.WriteLine($"Feature count: {count}");
```

## Field domain by name

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#parameter:GetFieldDomain.FieldName#1 hash: 6f4dc5e143937b9a -->

```csharp
FeatureSet? results = await subtypeSublayer.QueryFeatures(query);

// The overload without a feature works when the domain is a coded value domain; a range domain needs
// the feature whose value it describes.
IDomainUnion? domain = await subtypeSublayer.GetFieldDomain("Height");

Console.WriteLine($"domain: {domain}");
```

## Query related features for chosen ids

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#parameter:QueryRelatedFeatures.Options#1 hash: ebe215ab61e0c730 -->

```csharp
var query = new RelationshipQuery
{
    OutFields = ["*"],
    RelationshipId = relationshipId,
    ObjectIds = [new ObjectId(385), new ObjectId(416)]
};

// ArcGIS: sublayer.queryRelatedFeatures(query).then(…). GeoBlazor returns the same per-objectId map.
Dictionary<string, FeatureSet>? result = await sublayer.QueryRelatedFeatures(query);

foreach ((string objectId, FeatureSet features) in result ?? [])
{
    foreach (Graphic feature in features.Features ?? [])
    {
        Console.WriteLine($"{objectId}: {feature.Attributes}");
    }
}
```

## Count related features for chosen ids

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#parameter:QueryRelatedFeaturesCount.Options#1 hash: 79ca50fc3f08ef84 -->

```csharp
var query = new RelationshipQuery
{
    OutFields = ["*"],
    RelationshipId = relationshipId,
    ObjectIds = [new ObjectId(385), new ObjectId(416)]
};

// The result maps each object id to the number of related features it has.
Dictionary<string, int>? counts = await sublayer.QueryRelatedFeaturesCount(query);

foreach ((string objectId, int count) in counts ?? [])
{
    Console.WriteLine($"{objectId}: {count}");
}
```

## Query object ids for a whole layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#parameter:QueryObjectIds.Options#1 hash: ffbb2e06e429d1cd -->

```csharp
// No query returns the object ids of every feature in the layer.
ObjectId[]? objectIds = await subtypeSublayer.QueryObjectIds();

Console.WriteLine(string.Join(", ", objectIds ?? []));
```

## Query features with chosen fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#parameter:QueryFeatures.Options#1 hash: e5277d9e8ac8810a -->

```csharp
// Obtain a sublayer by its subtype code, then query attributes only, with no geometry returned.
SubtypeSublayer? sublayer = await subtypeGroupLayer.FindSublayerForSubtypeCode(2);

var query = new Query
{
    Where = "1=1",
    ReturnGeometry = false,
    OutFields = ["State_Name", "City_Name", "pop2010"]
};

FeatureSet? results = await sublayer!.QueryFeatures(query);

Console.WriteLine(results?.Features?.Length ?? 0);
```

## Query attachments

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#method:QueryAttachments#1 hash: bb2f5ddb55da9525 -->

```csharp
ObjectId[]? objectIds = await subtypeGroupLayer.QueryObjectIds();

var attachmentQuery = new AttachmentQuery
{
    ObjectIds = objectIds,
    // ArcGIS names this filter definitionExpression on the attachment query.
    Where = "OBJECTID < 735",
    AttachmentTypes = ["image/jpeg"]
};

// Pass a single object id when the layer's capabilities.operations.supportsQueryAttachments is false.
Dictionary<string, AttachmentInfo[]>? attachments =
    await subtypeGroupLayer.QueryAttachments(attachmentQuery);

foreach ((string objectId, AttachmentInfo[] infos) in attachments ?? [])
{
    foreach (AttachmentInfo info in infos)
    {
        Console.WriteLine($"{objectId}: {info.Name} ({info.ContentType}, {info.Size} bytes) {info.Url}");
    }
}
```

## Apply edits

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#parameter:ApplyEdits.Options#1 hash: ca8130ab07cfa754 -->

```csharp
// ArcGIS passes addFeatures and deleteFeatures; GeoBlazor collects them in an EditingEdits record.
var edits = new EditingEdits
{
    AddFeatures =
    [
        new Graphic
        {
            Geometry = geometry,
            Attributes = new AttributesDictionary
            {
                ["Description"] = "This is the description",
                ["Address"] = "380 New York St",
                ["Report_Date"] = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()
            }
        }
    ],
    // Delete by object id, or by global id with GlobalId instead.
    DeleteFeatures = new EditingEditsDeleteFeature(
        editingEditsDeleteFeatureFeatureIdentifierCollection:
        [
            new FeatureIdentifier(ObjectId: new ObjectId(467)),
            new FeatureIdentifier(ObjectId: new ObjectId(500))
        ])
};

EditsResult? result = await subtypeSublayer.ApplyEdits(edits);
```

## Query object with its current definition expression

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#method:CreateQuery#1 hash: aff9c75a9312ce3f -->

```csharp
// ArcGIS: SubtypeSublayer.createQuery() returns a Query whose outFields is already ["*"] and whose
// where is "1=1".
Query query = (await subtypeSublayer.CreateQuery())!;
query.OutFields = ["*"];
query.Where = "1=1";
```

## Narrow a layer's own query

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#method:CreateQuery#2 hash: d16f9845a6ed874d -->

```csharp
Query query = (await sublayer.CreateQuery())!;

// Filter by a region of interest, and add to the layer's current definition expression.
query.Geometry = extentForRegionOfInterest;
query.Where = $"{query.Where} AND TYPE = 'Extreme'";

FeatureSet? results = await sublayer.QueryFeatures(query);

Console.WriteLine(results?.Features?.Length ?? 0);
```

## Labels

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#property:LabelingInfo#1 hash: fa5edec5af484c14 -->

```razor
<SubtypeSublayer SubtypeCode="14" LabelsVisible="true">
    @* ArcGIS assigns labelingInfo = [labelClass]; GeoBlazor renders the LabelClass as a child. *@
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.NAME" />
        <TextSymbol HaloSize="1" Color="@(new MapColor(0, 0, 0))">
            <MapFont Size="10" />
        </TextSymbol>
    </LabelClass>
</SubtypeSublayer>
```

## Hide a subtype sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeSublayer#property:Visible#1 hash: 9a246c6c13c108a3 -->

```csharp
// ArcGIS assigns layer.visible = false; GeoBlazor sets the same property on the sublayer.
sublayer.Visible = false;
```
