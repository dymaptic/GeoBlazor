namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Base class for all Protobuf serialization records for MapComponents.
/// </summary>
[ProtoContract(Name = "MapComponent")]
public abstract record MapComponentSerializationRecord
{
    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public abstract bool IsNull { get; init; }

    /// <summary>
    ///     The GeoBlazor component identity carried through serialization. Declared abstract so each concrete record
    ///     re-declares it with its own <see cref="ProtoMemberAttribute" />; protobuf-net ignores plainly inherited
    ///     members.
    /// </summary>
    [ProtoMember(1001)]
    public abstract string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to the original type.
    /// </summary>
    public abstract IProtobufSerializable? FromSerializationRecord();

    /// <summary>
    ///     Copies <see cref="Id" /> onto a reconstructed component, for components that carry a GeoBlazor identity.
    /// </summary>
    protected T? ApplyId<T>(T? component) where T : class
    {
        // Components default to a fresh Guid, so an unparsable Id simply leaves that default in place.
        if (component is MapComponent mapComponent && Guid.TryParse(Id, out Guid guid))
        {
            mapComponent.Id = guid;
        }

        return component;
    }
}

/// <summary>
///     Base class for Protobuf serialization records representing collections.
/// </summary>
[ProtoContract(Name = "MapComponentCollection")]
public abstract record MapComponentBaseCollectionSerializationRecord
{
    /// <summary>
    ///     Indicates whether this collection record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public abstract bool IsNull { get; init; }
}

/// <summary>
///     Generic base class for Protobuf serialization records representing collections of a specific item type.
/// </summary>
/// <typeparam name="TItem">The type of items in the collection.</typeparam>
public abstract record MapComponentCollectionSerializationRecord<TItem> : MapComponentBaseCollectionSerializationRecord
    where TItem : MapComponentSerializationRecord
{
    /// <summary>
    ///     The collection of serialization record items.
    /// </summary>
    public abstract TItem[]? Items { get; set; }
}

/// <summary>
///     Protobuf serialization record for Geometry types.
/// </summary>
[ProtoContract(Name = "Geometry")]
public record GeometrySerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public GeometrySerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new GeometrySerializationRecord with the specified values.
    /// </summary>
    public GeometrySerializationRecord(string Id, string Type, GeometrySerializationRecord? Extent,
        SpatialReferenceSerializationRecord? SpatialReference)
    {
        this.Id = Id;
        this.Type = Type;
        this.Extent = Extent;
        this.SpatialReference = SpatialReference;
    }

    /// <summary>
    ///     The geometry type (point, polyline, polygon, extent, multipoint, mesh).
    /// </summary>
    [ProtoMember(1)]
    public string Type { get; set; } = string.Empty;

    /// <summary>
    ///     The extent of the geometry.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public GeometrySerializationRecord? Extent { get; set; }

    /// <summary>
    ///     The spatial reference of the geometry.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public SpatialReferenceSerializationRecord? SpatialReference { get; set; }

    /// <summary>
    ///     The longitude coordinate for point geometries.
    /// </summary>
    [ProtoMember(4)]
    public double? Longitude { get; set; }

    /// <summary>
    ///     The latitude coordinate for point geometries.
    /// </summary>
    [ProtoMember(5)]
    public double? Latitude { get; set; }

    /// <summary>
    ///     The X coordinate for point geometries.
    /// </summary>
    [ProtoMember(6)]
    public double? X { get; set; }

    /// <summary>
    ///     The Y coordinate for point geometries.
    /// </summary>
    [ProtoMember(7)]
    public double? Y { get; set; }

    /// <summary>
    ///     The Z coordinate for point geometries.
    /// </summary>
    [ProtoMember(8)]
    public double? Z { get; set; }

    /// <summary>
    ///     The paths for polyline geometries.
    /// </summary>
    [ProtoMember(9)]
    public MapPathSerializationRecord[]? Paths { get; set; }

    /// <summary>
    ///     The rings for polygon geometries.
    /// </summary>
    [ProtoMember(10)]
    public MapPathSerializationRecord[]? Rings { get; set; }

    /// <summary>
    ///     The maximum X coordinate for extent geometries.
    /// </summary>
    [ProtoMember(11)]
    public double? Xmax { get; set; }

    /// <summary>
    ///     The minimum X coordinate for extent geometries.
    /// </summary>
    [ProtoMember(12)]
    public double? Xmin { get; set; }

    /// <summary>
    ///     The maximum Y coordinate for extent geometries.
    /// </summary>
    [ProtoMember(13)]
    public double? Ymax { get; set; }

    /// <summary>
    ///     The minimum Y coordinate for extent geometries.
    /// </summary>
    [ProtoMember(14)]
    public double? Ymin { get; set; }

    /// <summary>
    ///     The maximum Z coordinate for extent geometries.
    /// </summary>
    [ProtoMember(15)]
    public double? Zmax { get; set; }

    /// <summary>
    ///     The minimum Z coordinate for extent geometries.
    /// </summary>
    [ProtoMember(16)]
    public double? Zmin { get; set; }

    /// <summary>
    ///     The maximum M value for extent geometries.
    /// </summary>
    [ProtoMember(17)]
    public double? Mmax { get; set; }

    /// <summary>
    ///     The minimum M value for extent geometries.
    /// </summary>
    [ProtoMember(18)]
    public double? Mmin { get; set; }

    /// <summary>
    ///     Indicates whether the geometry has M values.
    /// </summary>
    [ProtoMember(19)]
    public bool? HasM { get; set; }

    /// <summary>
    ///     Indicates whether the geometry has Z values.
    /// </summary>
    [ProtoMember(20)]
    public bool? HasZ { get; set; }

    /// <summary>
    ///     The M value for point geometries.
    /// </summary>
    [ProtoMember(21)]
    public double? M { get; set; }

    /// <summary>
    ///     The centroid of polygon geometries.
    /// </summary>
    [ProtoMember(22)]
    public GeometrySerializationRecord? Centroid { get; set; }

    /// <summary>
    ///     Indicates whether the polygon is self-intersecting.
    /// </summary>
    [ProtoMember(23)]
    public bool? IsSelfIntersecting { get; set; }

    /// <summary>
    ///     The center point for circle geometries.
    /// </summary>
    [ProtoMember(24)]
    public GeometrySerializationRecord? Center { get; set; }

    /// <summary>
    ///     Indicates whether the circle is geodesic.
    /// </summary>
    [ProtoMember(25)]
    public bool? Geodesic { get; set; }

    /// <summary>
    ///     The number of points in the circle.
    /// </summary>
    [ProtoMember(26)]
    public int? NumberOfPoints { get; set; }

    /// <summary>
    ///     The radius of the circle.
    /// </summary>
    [ProtoMember(27)]
    public double? Radius { get; set; }

    /// <summary>
    ///     The unit of the radius.
    /// </summary>
    [ProtoMember(28)]
    public string? RadiusUnit { get; set; }

    /// <summary>
    ///     Multipoint geometry points.
    /// </summary>
    [ProtoMember(30)]
    public MapPointSerializationRecord[]? Points { get; set; }

    /// <summary>
    ///     Indicates whether the geometry is simple.
    /// </summary>
    [ProtoMember(31)]
    public bool? IsSimple { get; set; }

    /// <summary>
    ///     The mesh components for mesh geometries.
    /// </summary>
    [ProtoMember(32)]
    public MeshComponentSerializationRecord[]? Components { get; set; }

    /// <summary>
    ///     The transform for mesh geometries.
    /// </summary>
    [ProtoMember(33)]
    public MeshTransformSerializationRecord? Transform { get; set; }

    /// <summary>
    ///     The vertex attributes for mesh geometries.
    /// </summary>
    [ProtoMember(34)]
    public MeshVertexAttributesSerializationRecord? VertexAttributes { get; set; }

    /// <summary>
    ///     The vertex space for mesh geometries.
    /// </summary>
    [ProtoMember(35)]
    public MeshVertexSpaceSerializationRecord? VertexSpace { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

#pragma warning disable CS0618 // Type or member is obsolete
    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        var extent = Extent?.FromSerializationRecord() as Extent;
        Guid? id = Guid.TryParse(Id, out var guidId) ? guidId : null;

        switch (Type)
        {
            case "point":
                return new Point(Longitude, Latitude, X, Y, Z, SpatialReference?.FromSerializationRecord() as SpatialReference,
                    HasM, HasZ, M)
                { Extent = extent, ReadbackId = id };
            case "polyline":
                var paths = Paths?.Any(p => !p.IsNull) == true
                    ? Paths.Select(x => x.FromSerializationRecord()!).Cast<MapPath>().ToArray()
                    : null;

                if (paths is null)
                {
                    return null;
                }

                return new Polyline(paths,
                    SpatialReference?.FromSerializationRecord() as SpatialReference, HasM, HasZ)
                {
                    Extent = extent,
                    ReadbackId = id,
                    IsSimple = IsSimple
                };
            case "polygon":
                var rings = Rings?.Any(p => !p.IsNull) == true
                    ? Rings.Select(x => x.FromSerializationRecord()!).Cast<MapPath>().ToArray()
                    : null;

                // A circle's shape is center plus radius, and it carries rings only once ArcGIS has
                // tessellated it, so a ringless circle is valid even though a ringless polygon is not.
                if (Center is not null && Radius is not null && !Center.IsNull)
                {
                    return new Circle((Point)Center.FromSerializationRecord()!, Radius.Value,
                        Geodesic, HasM, HasZ, NumberOfPoints,
                        RadiusUnit is not null && RadiusUnit.TryFromWireValue<SegmentLengthUnit>(out SegmentLengthUnit radiusUnit)
                            ? radiusUnit
                            : null, rings,
                        SpatialReference?.FromSerializationRecord() as SpatialReference)
                    { Extent = extent, ReadbackId = id, IsSimple = IsSimple };
                }

                if (rings is null)
                {
                    return null;
                }

                // ArcGIS 5.x deprecated Polygon.centroid and the generator no longer emits deprecated
                // members, so the polygon constructor has no centroid parameter to pass.
                return new Polygon(rings,
                    SpatialReference?.FromSerializationRecord() as SpatialReference, HasM,
                    HasZ)
                { Extent = extent, ReadbackId = id, IsSimple = IsSimple };
            case "extent":
                return new Extent(Xmax!.Value, Xmin!.Value, Ymax!.Value, Ymin!.Value, Zmax, Zmin, Mmax, Mmin,
                    SpatialReference?.FromSerializationRecord() as SpatialReference, HasM, HasZ)
                { ReadbackId = id, IsSimple = IsSimple };
            case "multipoint":
                Point[]? points = Points?.Any(p => !p.IsNull) == true
                    ? Points.Select(p =>
                        {
                            var mp = (MapPoint)p.FromSerializationRecord()!;

                            return new Point(x: mp[0], y: mp[1]);
                        })
                        .ToArray()
                    : null;

                return new Multipoint(HasM, HasZ, points,
                    SpatialReference?.FromSerializationRecord() as SpatialReference)
                {
                    Extent = extent,
                    ReadbackId = id,
                    IsSimple = IsSimple
                };
            case "mesh":
                return new Mesh(Components?.Select(c => c.FromSerializationRecord()).OfType<MeshComponent>().ToArray(),
                    HasM, HasZ,
                    SpatialReference?.FromSerializationRecord() as SpatialReference,
                    Transform?.FromSerializationRecord() as MeshTransform,
                    VertexAttributes?.FromSerializationRecord() as MeshVertexAttributes,
                    VertexSpace?.FromSerializationRecord() as IMeshVertexSpace)
                {
                    Extent = extent,
                    ReadbackId = id,
                    IsSimple = IsSimple
                };
            default:
                throw new ArgumentOutOfRangeException();
        }
    }
#pragma warning restore CS0618
}

[ProtoContract(Name = "GeometryCollection")]
internal record
    GeometryCollectionSerializationRecord : MapComponentCollectionSerializationRecord<GeometrySerializationRecord>
{
    public GeometryCollectionSerializationRecord()
    {
    }

    public GeometryCollectionSerializationRecord(GeometrySerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override GeometrySerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for Content types.
/// </summary>
[ProtoContract(Name = "Content")]
public record ContentSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ContentSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ContentSerializationRecord with the specified values.
    /// </summary>
    public ContentSerializationRecord(string Id, string Type)
    {
        this.Type = Type;
        this.Id = Id;
    }

    /// <summary>
    ///     The popup content type.
    /// </summary>
    [ProtoMember(1)]
    public string Type { get; init; } = string.Empty;

    /// <summary>
    ///     The description of the popup content.
    /// </summary>
    [ProtoMember(2)]
    public string? Description { get; init; }

    /// <summary>
    ///     The display type of the popup content.
    /// </summary>
    [ProtoMember(3)]
    public string? DisplayType { get; init; }

    /// <summary>
    ///     The title of the popup content.
    /// </summary>
    [ProtoMember(4)]
    public string? Title { get; init; }

    /// <summary>
    ///     The expression info for expression popup content.
    /// </summary>
    [ProtoMember(5)]
    public ElementExpressionInfoSerializationRecord? ExpressionInfo { get; init; }

    /// <summary>
    ///     The field info array for fields popup content.
    /// </summary>
    [ProtoMember(6)]
    public FieldInfoSerializationRecord[]? FieldInfos { get; init; }

    /// <summary>
    ///     The active media info index for media popup content.
    /// </summary>
    [ProtoMember(7)]
    public int? ActiveMediaInfoIndex { get; init; }

    /// <summary>
    ///     The media info array for media popup content.
    /// </summary>
    [ProtoMember(8)]
    public MediaInfoSerializationRecord[]? MediaInfos { get; init; }

    /// <summary>
    ///     The display count for relationship popup content.
    /// </summary>
    [ProtoMember(9)]
    public int? DisplayCount { get; init; }

    /// <summary>
    ///     The order by fields for relationship popup content.
    /// </summary>
    [ProtoMember(10)]
    public RelatedRecordsInfoFieldOrderSerializationRecord[]? OrderByFields { get; init; }

    /// <summary>
    ///     The relationship ID for relationship popup content.
    /// </summary>
    [ProtoMember(11)]
    public long? RelationshipId { get; init; }

    /// <summary>
    ///     The text for text popup content.
    /// </summary>
    [ProtoMember(12)]
    public string? Text { get; init; }

    /// <summary>
    ///     The out fields for custom popup content.
    /// </summary>
    [ProtoMember(14)]
    public string[]? OutFields { get; init; }

    /// <summary>
    ///     The creator for custom popup content, flattened to whichever union member was supplied. Reuses
    ///     <see cref="PopupTemplateContentSerializationRecord" /> because CustomContent.Creator is the same union
    ///     (string / element / widget) plus the function form, carried by
    ///     <see cref="PopupTemplateContentSerializationRecord.HasContentFunction" />.
    /// </summary>
    [ProtoMember(15)]
    public PopupTemplateContentSerializationRecord? Creator { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guidId) ? guidId : null;

        // "custom" has no arm because CustomContent does not implement IContent, so it reaches the
        // NotSupportedException below.
        return Type switch
        {
            "fields" => new FieldsContent(FieldInfos?.Any(i => !i.IsNull) == true
                    ? FieldInfos.Select(i => (FieldInfo)i.FromSerializationRecord()!).ToArray()
                    : [],
                Description, Title)
            { ReadbackId = id },
            "text" => new TextContent(Text) { ReadbackId = id },
            "attachments" => new AttachmentsContent(Title, Description,
                DisplayType is null ? null : DisplayType.FromWireValue<AttachmentsContentDisplayType>())
            { ReadbackId = id },
            "expression" => ExpressionInfo is null ? null : new ExpressionContent(ExpressionInfo.FromSerializationRecord() as ElementExpressionInfo) { ReadbackId = id },
            "media" => new MediaContent(Title, Description, MediaInfos?.Any(i => !i.IsNull) == true
                    ? MediaInfos.Select(i => (MediaInfo)i.FromSerializationRecord()!).ToArray()
                    : null,
                ActiveMediaInfoIndex)
            { ReadbackId = id },
            "relationship" => new RelationshipContent(Title, Description, DisplayCount,
                DisplayType is null ? null : DisplayType.FromWireValue<RelationshipDisplayType>(),
                OrderByFields?.Any(f => !f.IsNull) == true
                    ? OrderByFields.Select(x => (RelatedRecordsInfoFieldOrder)x.FromSerializationRecord()!).ToList()
                    : null,
                RelationshipId)
            { ReadbackId = id },
            _ => throw new NotSupportedException($"Content type {Type} is not supported")
        };
    }
}

[ProtoContract(Name = "ContentCollection")]
internal record
    ContentCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    ContentSerializationRecord>
{
    public ContentCollectionSerializationRecord()
    {
    }

    public ContentCollectionSerializationRecord(ContentSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override ContentSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for PopupExpressionInfo.
/// </summary>
[ProtoContract(Name = "PopupExpressionInfo")]
public record PopupExpressionInfoSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public PopupExpressionInfoSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new PopupExpressionInfoSerializationRecord with the specified values.
    /// </summary>
    public PopupExpressionInfoSerializationRecord(string Id, string? Expression, string? Name, string? Title,
        PopupExpressionInfoReturnType? ReturnType)
    {
        this.Id = Id;
        this.Expression = Expression;
        this.Name = Name;
        this.Title = Title;
        this.ReturnType = ReturnType?.ToWireValue();
    }

    /// <summary>
    ///     The Arcade expression string.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(1)]
    public string? Expression { get; init; }

    /// <summary>
    ///     The name of the expression.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public string? Name { get; init; }

    /// <summary>
    ///     The title of the expression.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public string? Title { get; init; }

    /// <summary>
    ///     The return type of the expression.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(4)]
    public string? ReturnType { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guid) ? guid : null;

        return new PopupExpressionInfo(Expression, Name,
            ReturnType is null ? null : ReturnType.FromWireValue<PopupExpressionInfoReturnType>(),
            Title)
        { ReadbackId = id };
    }
}

[ProtoContract(Name = "PopupExpressionInfoCollection")]
internal record
    PopupExpressionInfoCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    PopupExpressionInfoSerializationRecord>
{
    public PopupExpressionInfoCollectionSerializationRecord()
    {
    }

    public PopupExpressionInfoCollectionSerializationRecord(PopupExpressionInfoSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override PopupExpressionInfoSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for PopupTemplate.
/// </summary>
[ProtoContract(Name = "PopupTemplate")]
public record PopupTemplateSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public PopupTemplateSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new PopupTemplateSerializationRecord with the specified values.
    /// </summary>
    public PopupTemplateSerializationRecord(string? Title,
        PopupTemplateContentSerializationRecord? Content = null,
        IEnumerable<string>? OutFields = null,
        IEnumerable<FieldInfoSerializationRecord>? FieldInfos = null,
        IEnumerable<PopupExpressionInfoSerializationRecord>? ExpressionInfos = null,
        bool? OverwriteActions = null,
        bool? ReturnGeometry = null,
        IEnumerable<ActionBaseSerializationRecord>? Actions = null,
        string? Id = null,
        bool? HasTitleFunction = null,
        bool? HasContentFunction = null)
    {
        this.Title = Title;
        this.OutFields = OutFields;
        this.FieldInfos = FieldInfos;
        this.Content = Content;
        this.ExpressionInfos = ExpressionInfos;
        this.OverwriteActions = OverwriteActions;
        this.ReturnGeometry = ReturnGeometry;
        this.Actions = Actions;
        this.Id = Id;
        this.HasTitleFunction = HasTitleFunction;
        this.HasContentFunction = HasContentFunction;
    }

    /// <summary>
    ///     The title of the popup template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(1)]
    public string? Title { get; init; }

    /// <summary>
    ///     The output fields for the popup template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public IEnumerable<string>? OutFields { get; init; }

    /// <summary>
    ///     The field info records for the popup template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public IEnumerable<FieldInfoSerializationRecord>? FieldInfos { get; init; }

    /// <summary>
    ///     The content records for the popup template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(4)]
    public PopupTemplateContentSerializationRecord? Content { get; init; }

    /// <summary>
    ///     The expression info records for the popup template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(5)]
    public IEnumerable<PopupExpressionInfoSerializationRecord>? ExpressionInfos { get; init; }

    /// <summary>
    ///     Indicates whether to overwrite actions.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(6)]
    public bool? OverwriteActions { get; init; }

    /// <summary>
    ///     Indicates whether to return geometry.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(7)]
    public bool? ReturnGeometry { get; init; }

    /// <summary>
    ///     The action records for the popup template.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(8)]
    public IEnumerable<ActionBaseSerializationRecord>? Actions { get; init; }

    /// <summary>
    ///     Whether or not there is a function to generate the title
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(10)]
    public bool? HasTitleFunction { get; init; }

    /// <summary>
    ///     Whether or not there is a function to generate the content
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(11)]
    public bool? HasContentFunction { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return ApplyId(new PopupTemplate(
            outFields: OutFields?.ToList(),
            fieldInfos: FieldInfos?.Any(i => !i.IsNull) == true
                ? FieldInfos.Select(f => (FieldInfo)f.FromSerializationRecord()!).ToList()
                : null,
            expressionInfos: ExpressionInfos?.Any(i => !i.IsNull) == true
                ? ExpressionInfos.Select(e => (PopupExpressionInfo)e.FromSerializationRecord()!).ToList()
                : null,
            overwriteActions: OverwriteActions,
            returnGeometry: ReturnGeometry,
            actions: Actions?.Any(a => !a.IsNull) == true
                ? Actions.Select(a => (ActionBase)a.FromSerializationRecord()!).ToList()
                : null,
            // `title` is the string | function | promise union wrapper in ArcGIS 5.x.
            title: Title is null
                ? null
                : new PopupTemplateTitle(popupTemplateTitlePopupTemplateTitleResolved: Title)));
    }
}

[ProtoContract(Name = "PopupTemplateCollection")]
internal record
    PopupTemplateCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    PopupTemplateSerializationRecord>
{
    public PopupTemplateCollectionSerializationRecord()
    {
    }

    public PopupTemplateCollectionSerializationRecord(PopupTemplateSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override PopupTemplateSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for PopupTemplateContent.
/// </summary>
[ProtoContract(Name = "PopupTemplateContent")]
public record PopupTemplateContentSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public PopupTemplateContentSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new PopupTemplateContentSerializationRecord with the specified values.
    /// </summary>
    public PopupTemplateContentSerializationRecord(IEnumerable<ContentSerializationRecord>? contentCollection,
        bool? hasContentFunction)
    {
        ContentCollection = contentCollection;
        HasContentFunction = hasContentFunction;
    }

    /// <summary>
    ///     The collection of content records for the popup template content.
    /// </summary>
    [ProtoMember(1)]
    public IEnumerable<ContentSerializationRecord>? ContentCollection { get; set; }

    /// <summary>
    ///     The identifier of the referenced HTML element for custom content.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public string? ElementReferenceId { get; init; }

    /// <summary>
    ///     The raw string content for the popup template content.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public string? ContentString { get; init; }

    /// <summary>
    ///     Whether or not there is a function to generate the content.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(4)]
    public bool? HasContentFunction { get; init; }

    /// <summary>
    ///     The identifier of the widget used as the popup template content.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(5)]
    public string? WidgetId { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        // PopupTemplateContent is a union holder; individual contents deserialize via ContentSerializationRecord
        return null;
    }
}

[ProtoContract(Name = "PopupTemplateContentCollection")]
internal record
    PopupTemplateContentCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    PopupTemplateContentSerializationRecord>
{
    public PopupTemplateContentCollectionSerializationRecord()
    {
    }

    public PopupTemplateContentCollectionSerializationRecord(PopupTemplateContentSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override PopupTemplateContentSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for Symbol types.
/// </summary>
[ProtoContract(Name = "Symbol")]
public record SymbolSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public SymbolSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new SymbolSerializationRecord with the specified values.
    /// </summary>
    public SymbolSerializationRecord(string Id,
        string Type,
        MapColorSerializationRecord? Color)
    {
        this.Id = Id;
        this.Type = Type;
        this.Color = Color;
    }

    /// <summary>
    ///     The symbol type.
    /// </summary>
    [ProtoMember(1)]
    public string Type { get; init; } = string.Empty;

    /// <summary>
    ///     The color of the symbol.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public MapColorSerializationRecord? Color { get; init; }

    /// <summary>
    ///     The outline of the symbol.
    /// </summary>
    [ProtoMember(3)]
    public SymbolSerializationRecord? Outline { get; init; }

    /// <summary>
    ///     The size of the symbol.
    /// </summary>
    [ProtoMember(4)]
    public double? Size { get; init; }

    /// <summary>
    ///     The style of the symbol.
    /// </summary>
    [ProtoMember(5)]
    public string? Style { get; init; }

    /// <summary>
    ///     The angle of the symbol.
    /// </summary>
    [ProtoMember(6)]
    public double? Angle { get; init; }

    /// <summary>
    ///     The X offset of the symbol.
    /// </summary>
    [ProtoMember(7)]
    public double? Xoffset { get; init; }

    /// <summary>
    ///     The Y offset of the symbol.
    /// </summary>
    [ProtoMember(8)]
    public double? Yoffset { get; init; }

    /// <summary>
    ///     The width of the symbol.
    /// </summary>
    [ProtoMember(9)]
    public double? Width { get; init; }

    /// <summary>
    ///     The line style of the symbol.
    /// </summary>
    [ProtoMember(10)]
    public string? LineStyle { get; init; }

    /// <summary>
    ///     The text content of a text symbol.
    /// </summary>
    [ProtoMember(11)]
    public string? Text { get; init; }

    /// <summary>
    ///     The halo color of a text symbol.
    /// </summary>
    [ProtoMember(12)]
    public MapColorSerializationRecord? HaloColor { get; init; }

    /// <summary>
    ///     The halo size of a text symbol.
    /// </summary>
    [ProtoMember(13)]
    public double? HaloSize { get; init; }

    /// <summary>
    ///     The font of a text symbol.
    /// </summary>
    [ProtoMember(14)]
    public MapFontSerializationRecord? Font { get; init; }

    /// <summary>
    ///     The height of the symbol.
    /// </summary>
    [ProtoMember(15)]
    public double? Height { get; init; }

    /// <summary>
    ///     The URL of a picture symbol.
    /// </summary>
    [ProtoMember(16)]
    public string? Url { get; init; }

    /// <summary>
    ///     The background color of a text symbol.
    /// </summary>
    [ProtoMember(17)]
    public MapColorSerializationRecord? BackgroundColor { get; init; }

    /// <summary>
    ///     The border line size of a text symbol.
    /// </summary>
    [ProtoMember(18)]
    public double? BorderLineSize { get; init; }

    /// <summary>
    ///     The border line color of a text symbol.
    /// </summary>
    [ProtoMember(19)]
    public MapColorSerializationRecord? BorderLineColor { get; init; }

    /// <summary>
    ///     The horizontal alignment of a text symbol.
    /// </summary>
    [ProtoMember(20)]
    public string? HorizontalAlignment { get; init; }

    /// <summary>
    ///     Indicates whether kerning is enabled for a text symbol.
    /// </summary>
    [ProtoMember(21)]
    public bool? Kerning { get; init; }

    /// <summary>
    ///     The line height of a text symbol.
    /// </summary>
    [ProtoMember(22)]
    public double? LineHeight { get; init; }

    /// <summary>
    ///     The line width of a text symbol.
    /// </summary>
    [ProtoMember(23)]
    public double? LineWidth { get; init; }

    /// <summary>
    ///     Indicates whether the symbol is rotated.
    /// </summary>
    [ProtoMember(24)]
    public bool? Rotated { get; init; }

    /// <summary>
    ///     The vertical alignment of a text symbol.
    /// </summary>
    [ProtoMember(25)]
    public string? VerticalAlignment { get; init; }

    /// <summary>
    ///     The X scale of a picture fill symbol.
    /// </summary>
    [ProtoMember(26)]
    public double? Xscale { get; init; }

    /// <summary>
    ///     The Y scale of a picture fill symbol.
    /// </summary>
    [ProtoMember(27)]
    public double? Yscale { get; init; }

    /// <summary>
    ///     The name of a web style symbol.
    /// </summary>
    [ProtoMember(29)]
    public string? Name { get; init; }

    /// <summary>
    ///     The portal URL of a web style symbol.
    /// </summary>
    [ProtoMember(30)]
    public string? PortalUrl { get; init; }

    /// <summary>
    ///     The style name of a web style symbol.
    /// </summary>
    [ProtoMember(31)]
    public string? StyleName { get; init; }

    /// <summary>
    ///     The style URL of a web style symbol.
    /// </summary>
    [ProtoMember(32)]
    public string? StyleUrl { get; init; }

    /// <summary>
    ///     The JSON payload of the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-CIMSymbol.html#CIMSymbolReference">CIMSymbolReference</a>.
    /// </summary>
    [ProtoMember(33)]
    public CIMSymbolReferenceSerializationRecord? Data { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return FromSerializationRecord();
    }

    /// <summary>
    ///     Converts this serialization record back to a Symbol, with an optional flag for outline context.
    /// </summary>
    public Symbol FromSerializationRecord(bool isOutline = false)
    {
        Guid? id = Guid.TryParse(Id, out var guidId) ? guidId : null;

        // The writers put a line style on Style, the field the TypeScript builders also write, so prefer it
        // over the LineStyle field, which nothing populates.
        string? lineStyle = Style ?? LineStyle;

        switch (Type)
        {
            case "web-style":
                Portal? portal = PortalUrl is null ? null : new Portal(url: PortalUrl);

                return new WebStyleSymbol(Color?.FromSerializationRecord() as MapColor, Name, portal, StyleName,
                    StyleUrl)
                { ReadbackId = id };
            case "cim":
                return new CIMSymbol(Color?.FromSerializationRecord() as MapColor,
                    Data?.FromSerializationRecord() as CIMSymbolReference)
                { ReadbackId = id };
            case "outline":
                return new Outline(Color?.FromSerializationRecord() as MapColor, Width,
                    lineStyle is null ? null : lineStyle.FromWireValue<LineStyle>())
                { ReadbackId = id };
            case "simple-marker":
                return new SimpleMarkerSymbol(Outline?.FromSerializationRecord(true) as Outline,
                    Color?.FromSerializationRecord() as MapColor, Size,
                    Style is null ? null : Style.FromWireValue<SimpleMarkerSymbolStyle>(), Angle, Xoffset, Yoffset)
                {
                    ReadbackId = id
                };
            case "simple-line":
                return isOutline
                    ? new Outline(Color?.FromSerializationRecord() as MapColor, Width,
                        lineStyle is null ? null : lineStyle.FromWireValue<LineStyle>())
                    { ReadbackId = id }
                    : new SimpleLineSymbol(Color?.FromSerializationRecord() as MapColor, Width,
                        lineStyle is null ? null : lineStyle.FromWireValue<LineStyle>())
                    { ReadbackId = id };
            case "simple-fill":
                return new SimpleFillSymbol(Outline?.FromSerializationRecord(true) as Outline,
                    Color?.FromSerializationRecord() as MapColor,
                    Style is null ? null : Style.FromWireValue<SimpleFillSymbolStyle>())
                { ReadbackId = id };
            case "picture-marker":
                return new PictureMarkerSymbol(Url!, Width, Height, Angle, Xoffset, Yoffset) { ReadbackId = id };
            case "picture-fill":
                return new PictureFillSymbol(url: Url!, width: Width, height: Height, xoffset: Xoffset,
                    yoffset: Yoffset, outline: Outline?.FromSerializationRecord(true) as Outline)
                { ReadbackId = id };
            case "text":
                return new TextSymbol(Text ?? string.Empty, Color?.FromSerializationRecord() as MapColor,
                    HaloColor?.FromSerializationRecord() as MapColor, HaloSize, Font?.FromSerializationRecord() as MapFont,
                    Angle, BackgroundColor?.FromSerializationRecord() as MapColor,
                    BorderLineColor?.FromSerializationRecord() as MapColor,
                    BorderLineSize,
                    HorizontalAlignment is null
                        ? null
                        : HorizontalAlignment.FromWireValue<TextHorizontalAlignment>(),
                    Kerning, LineHeight, LineWidth, Rotated,
                    VerticalAlignment is null
                        ? null
                        : VerticalAlignment.FromWireValue<TextVerticalAlignment>(), Xoffset,
                    Yoffset)
                { ReadbackId = id };
        }

        throw new ArgumentException($"Unknown symbol type: {Type}");
    }
}

[ProtoContract(Name = "SymbolCollection")]
internal record
    SymbolCollectionSerializationRecord : MapComponentCollectionSerializationRecord<SymbolSerializationRecord>
{
    public SymbolCollectionSerializationRecord()
    {
    }

    public SymbolCollectionSerializationRecord(SymbolSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override SymbolSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MapColor.
/// </summary>
[ProtoContract(Name = "MapColor")]
public record MapColorSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MapColorSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MapColorSerializationRecord with the specified values.
    /// </summary>
    public MapColorSerializationRecord(double[]? rgbaValues, string? hexOrNameValue)
    {
        RgbaValues = rgbaValues;
        HexOrNameValue = hexOrNameValue;
    }

    /// <summary>
    ///     The RGBA values of the color.
    /// </summary>
    [ProtoMember(1)]
    public double[]? RgbaValues { get; init; }

    /// <summary>
    ///     The hex or named color value.
    /// </summary>
    [ProtoMember(2)]
    public string? HexOrNameValue { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        if (HexOrNameValue is not null)
        {
            return new MapColor(HexOrNameValue);
        }

        if (RgbaValues is not null)
        {
            return new MapColor(RgbaValues);
        }

        return new MapColor();
    }
}

/// <summary>
///     Protobuf serialization record for a collection of MapColor.
/// </summary>
[ProtoContract(Name = "MapColorCollection")]
public record MapColorCollectionSerializationRecord
    : MapComponentCollectionSerializationRecord<MapColorSerializationRecord>
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MapColorCollectionSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MapColorCollectionSerializationRecord with the specified items.
    /// </summary>
    public MapColorCollectionSerializationRecord(MapColorSerializationRecord[] items)
    {
        Items = items;
    }

    /// <summary>
    ///     The collection of MapColor serialization records.
    /// </summary>
    [ProtoMember(1)]
    public sealed override MapColorSerializationRecord[]? Items { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for a collection of CIMSymbolBase.
/// </summary>
[ProtoContract(Name = "CIMSymbolBaseCollection")]
public record CIMSymbolBaseCollectionSerializationRecord
    : MapComponentCollectionSerializationRecord<CIMSymbolBaseSerializationRecord>
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public CIMSymbolBaseCollectionSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new CIMSymbolBaseCollectionSerializationRecord with the specified items.
    /// </summary>
    public CIMSymbolBaseCollectionSerializationRecord(CIMSymbolBaseSerializationRecord[] items)
    {
        Items = items;
    }

    /// <summary>
    ///     The collection of CIMSymbolBase serialization records.
    /// </summary>
    [ProtoMember(1)]
    public sealed override CIMSymbolBaseSerializationRecord[]? Items { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for ActionBase types.
/// </summary>
[ProtoContract(Name = "ActionBase")]
public record ActionBaseSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ActionBaseSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ActionBaseSerializationRecord with the specified values.
    /// </summary>
    public ActionBaseSerializationRecord(string Id,
        string Type,
        string? Title,
        string? ClassName,
        bool? Active,
        bool? Disabled,
        bool? Visible,
        string? ActionId)
    {
        this.Id = Id;
        this.Type = Type;
        this.Title = Title;
        this.ClassName = ClassName;
        this.Active = Active;
        this.Disabled = Disabled;
        this.Visible = Visible;
        this.ActionId = ActionId;
    }

    /// <summary>
    ///     The action type.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(1)]
    public string Type { get; init; } = string.Empty;

    /// <summary>
    ///     The title of the action.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public string? Title { get; init; }

    /// <summary>
    ///     The CSS class name for the action icon.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public string? ClassName { get; init; }

    /// <summary>
    ///     Indicates whether the action is active.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(4)]
    public bool? Active { get; init; }

    /// <summary>
    ///     Indicates whether the action is disabled.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(5)]
    public bool? Disabled { get; init; }

    /// <summary>
    ///     Indicates whether the action is visible.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(6)]
    public bool? Visible { get; init; }

    /// <summary>
    ///     The image URL for the action.
    /// </summary>
    [ProtoMember(8)]
    public string? Image { get; init; }

    /// <summary>
    ///     The toggle value for toggle actions.
    /// </summary>
    [ProtoMember(9)]
    public bool? Value { get; init; }

    /// <summary>
    ///     The action identifier.
    /// </summary>
    [ProtoMember(10)]
    public string? ActionId { get; init; }

    /// <summary>
    ///     The test value.
    /// </summary>
    [ProtoMember(11)]
    public string? Test { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guidId) ? guidId : null;

        return Type switch
        {
            // ArcGIS 5.x dropped className/active/disabled from the action types (the generator does not
            // emit deprecated members); the protobuf fields remain for wire compatibility.
            "button" => new ActionButton(title: Title, image: Image, actionId: ActionId)
            {
                ReadbackId = id
            },
            "toggle" => new ActionToggle(title: Title, actionId: ActionId, value: Value) { ReadbackId = id },
            _ => throw new NotSupportedException()
        };
    }
}

[ProtoContract(Name = "ActionBaseCollection")]
internal record
    ActionBaseCollectionSerializationRecord : MapComponentCollectionSerializationRecord<ActionBaseSerializationRecord>
{
    public ActionBaseCollectionSerializationRecord()
    {
    }

    public ActionBaseCollectionSerializationRecord(ActionBaseSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override ActionBaseSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MediaInfoValue types.
/// </summary>
[ProtoContract(Name = "MediaInfoValue")]
public record MediaInfoValueSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MediaInfoValueSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MediaInfoValueSerializationRecord with the specified values.
    /// </summary>
    public MediaInfoValueSerializationRecord(string Id, IEnumerable<string>? Fields = null,
        string? NormalizeField = null, string? TooltipField = null,
        IEnumerable<ChartMediaInfoValueSeriesSerializationRecord>? Series = null, string? LinkURL = null,
        string? SourceURL = null)
    {
        this.Id = Id;
        this.Fields = Fields;
        this.NormalizeField = NormalizeField;
        this.TooltipField = TooltipField;
        this.Series = Series;
        this.LinkURL = LinkURL;
        this.SourceURL = SourceURL;
    }

    /// <summary>
    ///     The fields used for chart values.
    /// </summary>
    [ProtoMember(1)]
    public IEnumerable<string>? Fields { get; init; }

    /// <summary>
    ///     The field used to normalize chart values.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public string? NormalizeField { get; init; }

    /// <summary>
    ///     The field used for tooltip display.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public string? TooltipField { get; init; }

    /// <summary>
    ///     The series data for chart media info.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(4)]
    public IEnumerable<ChartMediaInfoValueSeriesSerializationRecord>? Series { get; init; }

    /// <summary>
    ///     The link URL for image media info.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(5)]
    public string? LinkURL { get; init; }

    /// <summary>
    ///     The source URL for image media info.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(6)]
    public string? SourceURL { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guid) ? guid : null;

        if (LinkURL is not null || SourceURL is not null)
        {
            return new ImageMediaInfoValue(LinkURL, SourceURL) { ReadbackId = id };
        }

        return new ChartMediaInfoValue(Fields?.ToArray(), NormalizeField, TooltipField,
            Series?.Any(s => !s.IsNull) == true
                ? Series.Select(s => (ChartMediaInfoValueSeries)s.FromSerializationRecord()!).ToArray()
                : null)
        { ReadbackId = id };
    }
}

[ProtoContract(Name = "MediaInfoValueCollection")]
internal record
    MediaInfoValueCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    MediaInfoValueSerializationRecord>
{
    public MediaInfoValueCollectionSerializationRecord()
    {
    }

    public MediaInfoValueCollectionSerializationRecord(MediaInfoValueSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MediaInfoValueSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for ChartMediaInfoValueSeries.
/// </summary>
[ProtoContract(Name = "ChartMediaInfoValueSeries")]
public record ChartMediaInfoValueSeriesSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ChartMediaInfoValueSeriesSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ChartMediaInfoValueSeriesSerializationRecord with the specified values.
    /// </summary>
    public ChartMediaInfoValueSeriesSerializationRecord(string Id, string? FieldName, string? Tooltip, double? Value)
    {
        this.Id = Id;
        this.FieldName = FieldName;
        this.Tooltip = Tooltip;
        this.Value = Value;
    }

    /// <summary>
    ///     The field name for the series data.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(1)]
    public string? FieldName { get; init; }

    /// <summary>
    ///     The tooltip text for the series.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public string? Tooltip { get; init; }

    /// <summary>
    ///     The numeric value for the series.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public double? Value { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guid) ? guid : null;

        return new ChartMediaInfoValueSeries(FieldName, Tooltip, Value) { ReadbackId = id };
    }
}

[ProtoContract(Name = "ChartMediaInfoValueSeriesCollection")]
internal record ChartMediaInfoValueSeriesCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    ChartMediaInfoValueSeriesSerializationRecord>
{
    public ChartMediaInfoValueSeriesCollectionSerializationRecord()
    {
    }

    public ChartMediaInfoValueSeriesCollectionSerializationRecord(ChartMediaInfoValueSeriesSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override ChartMediaInfoValueSeriesSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for ElementExpressionInfo.
/// </summary>
[ProtoContract(Name = "ElementExpressionInfo")]
public record ElementExpressionInfoSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ElementExpressionInfoSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ElementExpressionInfoSerializationRecord with the specified values.
    /// </summary>
    public ElementExpressionInfoSerializationRecord(string? expression, string? title)
    {
        Expression = expression;
        Title = title;
    }

    /// <summary>
    ///     The Arcade expression string.
    /// </summary>
    [ProtoMember(1)]
    public string? Expression { get; init; }

    /// <summary>
    ///     The title of the expression.
    /// </summary>
    [ProtoMember(2)]
    public string? Title { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return ApplyId(new ElementExpressionInfo(Expression, Title));
    }
}

[ProtoContract(Name = "ElementExpressionInfoCollection")]
internal record
    ElementExpressionInfoCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    ElementExpressionInfoSerializationRecord>
{
    public ElementExpressionInfoCollectionSerializationRecord()
    {
    }

    public ElementExpressionInfoCollectionSerializationRecord(ElementExpressionInfoSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override ElementExpressionInfoSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for FieldInfo.
/// </summary>
[ProtoContract(Name = "FieldInfo")]
public record FieldInfoSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public FieldInfoSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new FieldInfoSerializationRecord with the specified values.
    /// </summary>
    public FieldInfoSerializationRecord(string Id, string? FieldName = null, string? Label = null,
        string? Tooltip = null, string? StringFieldOption = null, FieldInfoFormatSerializationRecord? Format = null,
        bool? IsEditable = null, bool? Visible = null)
    {
        this.Id = Id;
        this.FieldName = FieldName;
        this.Label = Label;
        this.Tooltip = Tooltip;
        this.StringFieldOption = StringFieldOption;
        this.Format = Format;
        this.IsEditable = IsEditable;
        this.Visible = Visible;
    }

    /// <summary>
    ///     The name of the field.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(1)]
    public string? FieldName { get; init; }

    /// <summary>
    ///     The label for the field.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public string? Label { get; init; }

    /// <summary>
    ///     The tooltip text for the field.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public string? Tooltip { get; init; }

    /// <summary>
    ///     The string field option type.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(4)]
    public string? StringFieldOption { get; init; }

    /// <summary>
    ///     The format for displaying the field value.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(5)]
    public FieldInfoFormatSerializationRecord? Format { get; init; }

    /// <summary>
    ///     Indicates whether the field is editable.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(6)]
    public bool? IsEditable { get; init; }

    /// <summary>
    ///     Indicates whether the field is visible.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(7)]
    public bool? Visible { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guid) ? guid : null;

        Enums.StringFieldOption? sfo = StringFieldOption switch
        {
            "rich-text" => Enums.StringFieldOption.RichText,
            "text-area" => Enums.StringFieldOption.TextArea,
            "text-box" => Enums.StringFieldOption.TextBox,
            _ => null
        };

        return new FieldInfo(FieldName, Label, Tooltip, sfo, Format?.FromSerializationRecord() as FieldInfoFormat,
            IsEditable, Visible);
    }
}

[ProtoContract(Name = "FieldInfoCollection")]
internal record
    FieldInfoCollectionSerializationRecord : MapComponentCollectionSerializationRecord<FieldInfoSerializationRecord>
{
    public FieldInfoCollectionSerializationRecord()
    {
    }

    public FieldInfoCollectionSerializationRecord(FieldInfoSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override FieldInfoSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for FieldInfoFormat.
/// </summary>
[ProtoContract(Name = "FieldInfoFormat")]
public record FieldInfoFormatSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public FieldInfoFormatSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new FieldInfoFormatSerializationRecord with the specified values.
    /// </summary>
    public FieldInfoFormatSerializationRecord(string Id,
        int? Places,
        bool? DigitSeparator,
        string? DateFormat)
    {
        this.Id = Id;
        this.Places = Places;
        this.DigitSeparator = DigitSeparator;
        this.DateFormat = DateFormat;
    }

    /// <summary>
    ///     The number of decimal places for numeric values.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(1)]
    public int? Places { get; init; }

    /// <summary>
    ///     Indicates whether to use a digit separator for numeric values.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public bool? DigitSeparator { get; init; }

    /// <summary>
    ///     The date format string.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public string? DateFormat { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guidId) ? guidId : null;

        Enums.DateFormat? df = DateFormat switch
        {
            "short-date" => Enums.DateFormat.ShortDate,
            "short-date-short-time" => Enums.DateFormat.ShortDateShortTime,
            "short-date-short-time-24" => Enums.DateFormat.ShortDateShortTime24,
            "short-date-long-time" => Enums.DateFormat.ShortDateLongTime,
            "short-date-long-time-24" => Enums.DateFormat.ShortDateLongTime24,
            "short-date-le" => Enums.DateFormat.ShortDateLe,
            "short-date-le-short-time" => Enums.DateFormat.ShortDateLeShortTime,
            "short-date-le-short-time-24" => Enums.DateFormat.ShortDateLeShortTime24,
            "short-date-le-long-time" => Enums.DateFormat.ShortDateLeLongTime,
            "short-date-le-long-time-24" => Enums.DateFormat.ShortDateLeLongTime24,
            "long-month-day-year" => Enums.DateFormat.LongMonthDayYear,
            "long-month-day-year-short-time" => Enums.DateFormat.LongMonthDayYearShortTime,
            "long-month-day-year-short-time-24" => Enums.DateFormat.LongMonthDayYearShortTime24,
            "long-month-day-year-long-time" => Enums.DateFormat.LongMonthDayYearLongTime,
            "long-month-day-year-long-time-24" => Enums.DateFormat.LongMonthDayYearLongTime24,
            "day-short-month-year" => Enums.DateFormat.DayShortMonthYear,
            "day-short-month-year-short-time" => Enums.DateFormat.DayShortMonthYearShortTime,
            "day-short-month-year-short-time-24" => Enums.DateFormat.DayShortMonthYearShortTime24,
            "day-short-month-year-long-time" => Enums.DateFormat.DayShortMonthYearLongTime,
            "day-short-month-year-long-time-24" => Enums.DateFormat.DayShortMonthYearLongTime24,
            "long-date" => Enums.DateFormat.LongDate,
            "long-date-short-time" => Enums.DateFormat.LongDateShortTime,
            "long-date-short-time-24" => Enums.DateFormat.LongDateShortTime24,
            "long-date-long-time" => Enums.DateFormat.LongDateLongTime,
            "long-date-long-time-24" => Enums.DateFormat.LongDateLongTime24,
            "long-month-year" => Enums.DateFormat.LongMonthYear,
            "short-month-year" => Enums.DateFormat.ShortMonthYear,
            "year" => Enums.DateFormat.Year,
            _ => null
        };

        return new FieldInfoFormat(Places, DigitSeparator, df) { ReadbackId = id };
    }
}

[ProtoContract(Name = "FieldInfoFormatCollection")]
internal record
    FieldInfoFormatCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    FieldInfoFormatSerializationRecord>
{
    public FieldInfoFormatCollectionSerializationRecord()
    {
    }

    public FieldInfoFormatCollectionSerializationRecord(FieldInfoFormatSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override FieldInfoFormatSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for Graphic.
/// </summary>
[ProtoContract(Name = "Graphic")]
public record GraphicSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public GraphicSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new GraphicSerializationRecord with the specified values.
    /// </summary>
    public GraphicSerializationRecord(string Id, GeometrySerializationRecord? Geometry,
        SymbolSerializationRecord? Symbol, PopupTemplateSerializationRecord? PopupTemplate,
        AttributeSerializationRecord[]? Attributes, bool? Visible, string? AggregateGeometries,
        GraphicOriginSerializationRecord? Origin, string? LayerId, string? ViewId)
    {
        this.Id = Id;
        this.Geometry = Geometry;
        this.Symbol = Symbol;
        this.PopupTemplate = PopupTemplate;
        this.Attributes = Attributes;
        this.Visible = Visible;
        this.AggregateGeometries = AggregateGeometries;
        this.Origin = Origin;
        this.LayerId = LayerId;
        this.ViewId = ViewId;
    }

    /// <summary>
    ///     The geometry of the graphic.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public GeometrySerializationRecord? Geometry { get; set; }

    /// <summary>
    ///     The symbol used to render the graphic.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public SymbolSerializationRecord? Symbol { get; set; }

    /// <summary>
    ///     The popup template for the graphic.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(4)]
    public PopupTemplateSerializationRecord? PopupTemplate { get; set; }

    /// <summary>
    ///     The attributes of the graphic.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(5)]
    public AttributeSerializationRecord[]? Attributes { get; set; }

    /// <summary>
    ///     Indicates whether the graphic is visible.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(6)]
    public bool? Visible { get; set; }

    /// <summary>
    ///     The aggregate geometries setting.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(7)]
    public string? AggregateGeometries { get; set; }

    /// <summary>
    ///     The origin information for the graphic.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(8)]
    public GraphicOriginSerializationRecord? Origin { get; set; }

    /// <summary>
    ///     The layer ID associated with the graphic.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(9)]
    public string? LayerId { get; set; }

    /// <summary>
    ///     The view ID associated with the graphic.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(10)]
    public string? ViewId { get; set; }

    /// <summary>
    ///     The stacked attributes for clustered graphics.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(11)]
    public AttributeSerializationRecord[]? StackedAttributes { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? graphicId = Guid.TryParse(Id, out var parsedGraphicId) ? parsedGraphicId : null;

        Guid? layerId = null;

        if (Guid.TryParse(LayerId, out var existingLayerId))
        {
            layerId = existingLayerId;
        }

        Guid? viewId = null;

        if (Guid.TryParse(ViewId, out var existingViewId))
        {
            viewId = existingViewId;
        }

        return new Graphic(Geometry?.FromSerializationRecord() as Geometry, Symbol?.FromSerializationRecord(),
            PopupTemplate?.FromSerializationRecord() as PopupTemplate, new AttributesDictionary(Attributes),
            Visible, null, AggregateGeometries, Origin?.FromSerializationRecord() as GraphicOrigin)
        {
            ReadbackId = graphicId,
#pragma warning disable BL0005
            LayerId = layerId,
#pragma warning restore BL0005
            ViewId = viewId
        };
    }
}

[ProtoContract(Name = "GraphicCollection")]
internal record
    GraphicCollectionSerializationRecord : MapComponentCollectionSerializationRecord<GraphicSerializationRecord>
{
    public GraphicCollectionSerializationRecord()
    {
    }

    public GraphicCollectionSerializationRecord(GraphicSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override GraphicSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MapFont.
/// </summary>
[ProtoContract(Name = "MapFont")]
public record MapFontSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MapFontSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MapFontSerializationRecord with the specified values.
    /// </summary>
    public MapFontSerializationRecord(string Id, double? Size, string? Family, string? FontStyle, string? Weight,
        string? Decoration)
    {
        this.Id = Id;
        this.Size = Size;
        this.Family = Family;
        this.FontStyle = FontStyle;
        this.Weight = Weight;
        this.Decoration = Decoration;
    }

    /// <summary>
    ///     The font size in points.
    /// </summary>
    [ProtoMember(1)]
    public double? Size { get; init; }

    /// <summary>
    ///     The font family name.
    /// </summary>
    [ProtoMember(2)]
    public string? Family { get; init; }

    /// <summary>
    ///     The font style (normal, italic, oblique).
    /// </summary>
    [ProtoMember(3)]
    public string? FontStyle { get; init; }

    /// <summary>
    ///     The font weight (normal, bold, bolder, lighter).
    /// </summary>
    [ProtoMember(4)]
    public string? Weight { get; init; }

    /// <summary>
    ///     The text decoration (underline, line-through, none).
    /// </summary>
    [ProtoMember(5)]
    public string? Decoration { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guid) ? guid : null;

        return new MapFont(Size ?? 0d, Family ?? string.Empty,
            FontStyle is null ? default : FontStyle.FromWireValue<FontStyle>(),
            Weight is null ? default : Weight.FromWireValue<FontWeight>(),
            Decoration is null ? default : Decoration.FromWireValue<TextDecoration>())
        { ReadbackId = id };
    }
}

[ProtoContract(Name = "MapFontCollection")]
internal record
    MapFontCollectionSerializationRecord : MapComponentCollectionSerializationRecord<MapFontSerializationRecord>
{
    public MapFontCollectionSerializationRecord()
    {
    }

    public MapFontCollectionSerializationRecord(MapFontSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MapFontSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MediaInfo.
/// </summary>
[ProtoContract(Name = "MediaInfo")]
public record MediaInfoSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MediaInfoSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MediaInfoSerializationRecord with the specified values.
    /// </summary>
    public MediaInfoSerializationRecord(string Id, string Type)
    {
        this.Id = Id;
        this.Type = Type;
    }

    /// <summary>
    ///     The media info type.
    /// </summary>
    [ProtoMember(1)]
    public string Type { get; init; } = string.Empty;

    /// <summary>
    ///     The alternative text for accessibility.
    /// </summary>
    [ProtoMember(2)]
    public string? AltText { get; init; }

    /// <summary>
    ///     The caption for the media.
    /// </summary>
    [ProtoMember(3)]
    public string? Caption { get; init; }

    /// <summary>
    ///     The title of the media.
    /// </summary>
    [ProtoMember(4)]
    public string? Title { get; init; }

    /// <summary>
    ///     The value containing media-specific data.
    /// </summary>
    [ProtoMember(5)]
    public MediaInfoValueSerializationRecord? Value { get; init; }

    /// <summary>
    ///     The refresh interval in minutes for image media.
    /// </summary>
    [ProtoMember(6)]
    public double? RefreshInterval { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guid) ? guid : null;

        return Type switch
        {
            "bar-chart" => new BarChartMediaInfo(Title, Caption, AltText,
                Value?.FromSerializationRecord() as ChartMediaInfoValue)
            { ReadbackId = id },
            "column-chart" => new ColumnChartMediaInfo(Title, Caption, AltText,
                Value?.FromSerializationRecord() as ChartMediaInfoValue)
            { ReadbackId = id },
            "pie-chart" => new PieChartMediaInfo(Title, Caption, AltText,
                Value?.FromSerializationRecord() as ChartMediaInfoValue)
            { ReadbackId = id },
            "line-chart" => new LineChartMediaInfo(Title, Caption, AltText,
                Value?.FromSerializationRecord() as ChartMediaInfoValue)
            { ReadbackId = id },
            "image-media" => new ImageMediaInfo(Title, Caption, AltText,
                Value?.FromSerializationRecord() as ImageMediaInfoValue,
                RefreshInterval)
            { ReadbackId = id },
            _ => throw new NotSupportedException($"MediaInfo type {Type} is not supported.")
        };
    }
}

[ProtoContract(Name = "MediaInfoCollection")]
internal record
    MediaInfoCollectionSerializationRecord : MapComponentCollectionSerializationRecord<MediaInfoSerializationRecord>
{
    public MediaInfoCollectionSerializationRecord()
    {
    }

    public MediaInfoCollectionSerializationRecord(MediaInfoSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MediaInfoSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for RelatedRecordsInfoFieldOrder.
/// </summary>
/// <param name="Field">
///     The field name to order by.
/// </param>
/// <param name="Order">
///     The order direction (asc or desc).
/// </param>
[ProtoContract(Name = "RelatedRecordsInfoFieldOrder")]
public record RelatedRecordsInfoFieldOrderSerializationRecord(
    [property: ProtoMember(1)] string? Field,
    [property: ProtoMember(2)] string? Order) : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public RelatedRecordsInfoFieldOrderSerializationRecord() : this(null, null)
    {
    }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? id = Guid.TryParse(Id, out var guid) ? guid : null;

        OrderBy? orderBy = Order is null ? null : Order.FromWireValue<OrderBy>();

        return new RelatedRecordsInfoFieldOrder(Field, orderBy) { ReadbackId = id };
    }
}

[ProtoContract(Name = "RelatedRecordsInfoFieldOrderCollection")]
internal record RelatedRecordsInfoFieldOrderCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    RelatedRecordsInfoFieldOrderSerializationRecord>
{
    public RelatedRecordsInfoFieldOrderCollectionSerializationRecord()
    {
    }

    public RelatedRecordsInfoFieldOrderCollectionSerializationRecord(
        RelatedRecordsInfoFieldOrderSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override RelatedRecordsInfoFieldOrderSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for SpatialReference.
/// </summary>
[ProtoContract(Name = "SpatialReference")]
public record SpatialReferenceSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public SpatialReferenceSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new SpatialReferenceSerializationRecord with the specified values.
    /// </summary>
    public SpatialReferenceSerializationRecord(int? Wkid, string? Wkt = null, string? Wkt2 = null)
    {
        this.Wkid = Wkid;
        this.Wkt = Wkt;
        this.Wkt2 = Wkt2;
    }

    /// <summary>
    ///     The well-known ID of the spatial reference.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(1)]
    public int? Wkid { get; init; }

    /// <summary>
    ///     The well-known text (WKT) of the spatial reference.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public string? Wkt { get; init; }

    /// <summary>
    ///     The well-known text 2 (WKT2) of the spatial reference.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public string? Wkt2 { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return ApplyId(new SpatialReference(Wkid ?? 4326, wkt: Wkt, wkt2: Wkt2));
    }
}

[ProtoContract(Name = "SpatialReferenceCollection")]
internal record
    SpatialReferenceCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    SpatialReferenceSerializationRecord>
{
    public SpatialReferenceCollectionSerializationRecord()
    {
    }

    public SpatialReferenceCollectionSerializationRecord(SpatialReferenceSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override SpatialReferenceSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for an attribute key-value pair.
/// </summary>
[ProtoContract(Name = "Attribute")]
public record AttributeSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public AttributeSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new AttributeSerializationRecord with the specified values.
    /// </summary>
    public AttributeSerializationRecord(string Key,
        string? Value,
        string ValueType)
    {
        this.Key = Key;
        this.Value = Value;
        this.ValueType = ValueType;
    }

    /// <summary>
    ///     The attribute key name.
    /// </summary>
    [ProtoMember(1)]
    public string Key { get; init; } = string.Empty;

    /// <summary>
    ///     The serialized attribute value.
    /// </summary>
    [ProtoMember(2)]
    public string? Value { get; init; }

    /// <summary>
    ///     The type name of the attribute value.
    /// </summary>
    [ProtoMember(3)]
    public string ValueType { get; init; } = string.Empty;

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Whether the attribute is the layer's object ID. A layer names its object ID field itself, so the field
    ///     type is what identifies it; the OBJECTID name is only the common default.
    /// </summary>
    internal bool IsObjectIdField =>
        string.Equals("OBJECTID", Key, StringComparison.OrdinalIgnoreCase)
        || string.Equals("oid", ValueType, StringComparison.OrdinalIgnoreCase)
        || string.Equals("esrifieldtypeoid", ValueType, StringComparison.OrdinalIgnoreCase)
        || string.Equals("oid-text", ValueType, StringComparison.OrdinalIgnoreCase);

    /// <summary>
    ///     Whether the object ID is text, so a numeric-looking identifier such as "0012" keeps its text.
    /// </summary>
    internal bool IsTextObjectIdField =>
        string.Equals("oid-text", ValueType, StringComparison.OrdinalIgnoreCase);

    /// <summary>
    ///     Reads an object ID as a number only when its text is the canonical form of that number. A value such as
    ///     "0012" keeps its text, because converting it to 12 would change the identifier the layer uses.
    /// </summary>
    internal static bool TryGetNumericObjectId(string? value, out long numericVal)
    {
        if (value is not null
            && long.TryParse(value, NumberStyles.AllowLeadingSign, CultureInfo.InvariantCulture, out long parsed)
            && string.Equals(value, parsed.ToString(CultureInfo.InvariantCulture), StringComparison.Ordinal))
        {
            numericVal = parsed;

            return true;
        }

        numericVal = 0;

        return false;
    }

    /// <summary>
    ///     Converts this serialization record back to a key-value tuple.
    /// </summary>
    public override IProtobufSerializable FromSerializationRecord()
    {
        if (Value is null)
        {
            return new AttributeDeserializationRecord(Key, Value);
        }

        if (IsObjectIdField)
        {
            if (!IsTextObjectIdField && TryGetNumericObjectId(Value, out long numVal))
            {
                return new AttributeDeserializationRecord(Key, new ObjectId(numVal));
            }

            return new AttributeDeserializationRecord(Key,
                new ObjectId(Value) { IsTextObjectId = IsTextObjectIdField });
        }

        switch (ValueType)
        {
            case "System.Int32":
            case "integer":
                return new AttributeDeserializationRecord(Key, int.Parse(Value!, CultureInfo.InvariantCulture));

            case "System.Int16":
            case "small-integer":
                return new AttributeDeserializationRecord(Key, short.Parse(Value!, CultureInfo.InvariantCulture));

            case "System.Int64":
            case "big-integer":
                return new AttributeDeserializationRecord(Key, long.Parse(Value!, CultureInfo.InvariantCulture));

            case "System.Single":
            case "single":
                return new AttributeDeserializationRecord(Key, float.Parse(Value!, CultureInfo.InvariantCulture));

            case "System.Double":
            case "double":
                return new AttributeDeserializationRecord(Key, double.Parse(Value!, CultureInfo.InvariantCulture));

            case "[object Number]":
                if (int.TryParse(Value, NumberStyles.None, CultureInfo.InvariantCulture, out var intVal))
                {
                    return new AttributeDeserializationRecord(Key, intVal);
                }

                if (long.TryParse(Value, NumberStyles.None, CultureInfo.InvariantCulture, out var longVal))
                {
                    return new AttributeDeserializationRecord(Key, longVal);
                }

                if (double.TryParse(Value, NumberStyles.AllowDecimalPoint, CultureInfo.InvariantCulture,
                    out var doubleVal))
                {
                    return new AttributeDeserializationRecord(Key, doubleVal);
                }

                return new AttributeDeserializationRecord(Key, Value);
            case "System.Boolean":
            case "[object Boolean]":
                return new AttributeDeserializationRecord(Key, bool.Parse(Value!));

            case "guid":
                return new AttributeDeserializationRecord(Key, Guid.Parse(Value!));

            case "System.DateTime":
            case "date":
            case "timestamp-offset":
            case "[object Date]":
                // Date is serialized in ArcGIS as a long unix timestamp, so we check for this first.
                if (long.TryParse(Value, out var unixTimestamp))
                {
                    return new AttributeDeserializationRecord(Key, DateTimeOffset.FromUnixTimeMilliseconds(unixTimestamp).DateTime);
                }

                return new AttributeDeserializationRecord(Key, DateTime.Parse(Value!, CultureInfo.InvariantCulture));

            case "System.DateOnly":
            case "date-only":
                return new AttributeDeserializationRecord(Key, DateOnly.Parse(Value!, CultureInfo.InvariantCulture));

            case "System.TimeOnly":
            case "time-only":
                return new AttributeDeserializationRecord(Key, TimeOnly.Parse(Value!, CultureInfo.InvariantCulture));

            default:
                if (Guid.TryParse(Value, out var guidValue))
                {
                    return new AttributeDeserializationRecord(Key, guidValue);
                }

                if (DateTime.TryParse(Value, CultureInfo.InvariantCulture, DateTimeStyles.None, out var dateValue))
                {
                    return new AttributeDeserializationRecord(Key, dateValue);
                }

                return new AttributeDeserializationRecord(Key, Value);
        }
    }
}

internal record AttributeDeserializationRecord(string Key, object? Value) : IProtobufSerializable;

/// <summary>
///     Protobuf serialization record for a collection of attributes.
/// </summary>
[ProtoContract(Name = "AttributeCollection")]
public record
    AttributeCollectionSerializationRecord : MapComponentCollectionSerializationRecord<AttributeSerializationRecord>
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public AttributeCollectionSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new AttributeCollectionSerializationRecord with the specified items.
    /// </summary>
    public AttributeCollectionSerializationRecord(AttributeSerializationRecord[] items)
    {
        Items = items;
    }

    /// <summary>
    ///     The collection of attribute serialization records.
    /// </summary>
    [ProtoMember(1)]
    public sealed override AttributeSerializationRecord[]? Items { get; set; } = [];

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for GraphicOrigin.
/// </summary>
[ProtoContract(Name = "GraphicOrigin")]
public record GraphicOriginSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public GraphicOriginSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new GraphicOriginSerializationRecord with the specified values.
    /// </summary>
    public GraphicOriginSerializationRecord(string? LayerId, string? ArcGISLayerId, int? LayerIndex)
    {
        this.LayerId = LayerId;
        this.ArcGISLayerId = ArcGISLayerId;
        this.LayerIndex = LayerIndex;
    }

    /// <summary>
    ///     The GeoBlazor layer ID.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(1)]
    public string? LayerId { get; init; }

    /// <summary>
    ///     The ArcGIS layer ID.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(2)]
    public string? ArcGISLayerId { get; init; }

    /// <summary>
    ///     The layer index within the map.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [ProtoMember(3)]
    public int? LayerIndex { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        // The 5.x record carries its owning VectorTileLayer, which the wire form does not transmit; the
        // ArcGIS layer id is the only piece that round-trips.
        // The hand-written GraphicOrigin base owns ArcGISLayerId, so the generated record no longer takes it
        // positionally (C# would flag the parameter unread, CS8907). Set the inherited member instead.
        return new VectorTileGraphicOrigin(null!)
        {
            ArcGISLayerId = ArcGISLayerId ?? string.Empty
        };
    }
}

[ProtoContract(Name = "GraphicOriginCollection")]
internal record
    GraphicOriginCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    GraphicOriginSerializationRecord>
{
    public GraphicOriginCollectionSerializationRecord()
    {
    }

    public GraphicOriginCollectionSerializationRecord(GraphicOriginSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override GraphicOriginSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MapPath.
/// </summary>
[ProtoContract(Name = "MapPath")]
public record MapPathSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MapPathSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MapPathSerializationRecord with the specified points.
    /// </summary>
    public MapPathSerializationRecord(MapPointSerializationRecord[] Points)
    {
        this.Points = Points;
    }

    /// <summary>
    ///     The points that make up the path.
    /// </summary>
    [ProtoMember(1)]
    public MapPointSerializationRecord[] Points { get; init; } = [];

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull || (Points.Length == 0) || Points.Any(p => p.IsNull))
        {
            return null;
        }

        return new MapPath(Points.Select(p => p.FromSerializationRecord()!).Cast<MapPoint>());
    }
}

[ProtoContract(Name = "MapPathCollection")]
internal record
    MapPathCollectionSerializationRecord : MapComponentCollectionSerializationRecord<MapPathSerializationRecord>
{
    public MapPathCollectionSerializationRecord()
    {
    }

    public MapPathCollectionSerializationRecord(MapPathSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MapPathSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MapPoint.
/// </summary>
[ProtoContract(Name = "MapPoint")]
public record MapPointSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MapPointSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MapPointSerializationRecord with the specified coordinates.
    /// </summary>
    public MapPointSerializationRecord(double[] Coordinates)
    {
        this.Coordinates = Coordinates;
    }

    /// <summary>
    ///     The coordinate values array.
    /// </summary>
    [ProtoMember(1)]
    public double[] Coordinates { get; init; } = [];

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return new MapPoint(Coordinates);
    }
}

[ProtoContract(Name = "MapPointCollection")]
internal record
    MapPointCollectionSerializationRecord : MapComponentCollectionSerializationRecord<MapPointSerializationRecord>
{
    public MapPointCollectionSerializationRecord()
    {
    }

    public MapPointCollectionSerializationRecord(MapPointSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MapPointSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MeshComponent.
/// </summary>
[ProtoContract(Name = "MeshComponent")]
public record MeshComponentSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MeshComponentSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MeshComponentSerializationRecord with the specified values.
    /// </summary>
    public MeshComponentSerializationRecord(byte[]? faces,
        MeshComponentMaterialSerializationRecord? material,
        string? name,
        string? shading)
    {
        Faces = faces;
        Material = material;
        Name = name;
        Shading = shading;
    }

    /// <summary>
    ///     The face indices for the mesh component.
    /// </summary>
    [ProtoMember(1)]
    public byte[]? Faces { get; init; }

    /// <summary>
    ///     The material for the mesh component.
    /// </summary>
    [ProtoMember(2)]
    public MeshComponentMaterialSerializationRecord? Material { get; init; }

    /// <summary>
    ///     The name of the mesh component.
    /// </summary>
    [ProtoMember(3)]
    public string? Name { get; init; }

    /// <summary>
    ///     The shading mode for the mesh component.
    /// </summary>
    [ProtoMember(4)]
    public string? Shading { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return ApplyId(new MeshComponent(Faces,
            Material?.FromSerializationRecord() as IMeshComponentMaterial,
            Name,
            Shading is null ? null : Shading.FromWireValue<MeshShading>()));
    }
}

[ProtoContract(Name = "MeshComponentCollection")]
internal record
    MeshComponentCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    MeshComponentSerializationRecord>
{
    public MeshComponentCollectionSerializationRecord()
    {
    }

    public MeshComponentCollectionSerializationRecord(MeshComponentSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MeshComponentSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MeshComponentMaterial.
/// </summary>
[ProtoContract(Name = "MeshComponentMaterial")]
public record MeshComponentMaterialSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MeshComponentMaterialSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MeshComponentMaterialSerializationRecord with the specified values.
    /// </summary>
    public MeshComponentMaterialSerializationRecord(double? alphaCutoff,
        string? alphaMode,
        MapColorSerializationRecord? color,
        MeshTextureSerializationRecord? colorTexture,
        MeshTextureTransformSerializationRecord? colorTextureTransform,
        bool? doubleSided,
        MeshTextureSerializationRecord? normalTexture,
        MeshTextureTransformSerializationRecord? normalTextureTransform,
        MapColorSerializationRecord? emissiveColor,
        MeshTextureSerializationRecord? emissiveTexture,
        MeshTextureTransformSerializationRecord? emissiveTextureTransform,
        double? metallic,
        MeshTextureSerializationRecord? metallicRoughnessTexture,
        MeshTextureSerializationRecord? occlusionTexture,
        MeshTextureTransformSerializationRecord? occlusionTextureTransform,
        double? roughness)
    {
        AlphaCutoff = alphaCutoff;
        AlphaMode = alphaMode;
        Color = color;
        ColorTexture = colorTexture;
        ColorTextureTransform = colorTextureTransform;
        DoubleSided = doubleSided;
        NormalTexture = normalTexture;
        NormalTextureTransform = normalTextureTransform;
        EmissiveColor = emissiveColor;
        EmissiveTexture = emissiveTexture;
        EmissiveTextureTransform = emissiveTextureTransform;
        Metallic = metallic;
        MetallicRoughnessTexture = metallicRoughnessTexture;
        OcclusionTexture = occlusionTexture;
        OcclusionTextureTransform = occlusionTextureTransform;
        Roughness = roughness;
    }

    /// <summary>
    ///     The alpha cutoff threshold.
    /// </summary>
    [ProtoMember(1)]
    public double? AlphaCutoff { get; init; }

    /// <summary>
    ///     The alpha blending mode.
    /// </summary>
    [ProtoMember(2)]
    public string? AlphaMode { get; init; }

    /// <summary>
    ///     The base color of the material.
    /// </summary>
    [ProtoMember(3)]
    public MapColorSerializationRecord? Color { get; init; }

    /// <summary>
    ///     The color texture.
    /// </summary>
    [ProtoMember(4)]
    public MeshTextureSerializationRecord? ColorTexture { get; init; }

    /// <summary>
    ///     The transform for the color texture.
    /// </summary>
    [ProtoMember(5)]
    public MeshTextureTransformSerializationRecord? ColorTextureTransform { get; init; }

    /// <summary>
    ///     Indicates whether the material is double-sided.
    /// </summary>
    [ProtoMember(6)]
    public bool? DoubleSided { get; init; }

    /// <summary>
    ///     The normal map texture.
    /// </summary>
    [ProtoMember(7)]
    public MeshTextureSerializationRecord? NormalTexture { get; init; }

    /// <summary>
    ///     The transform for the normal texture.
    /// </summary>
    [ProtoMember(8)]
    public MeshTextureTransformSerializationRecord? NormalTextureTransform { get; init; }

    /// <summary>
    ///     The emissive color.
    /// </summary>
    [ProtoMember(9)]
    public MapColorSerializationRecord? EmissiveColor { get; init; }

    /// <summary>
    ///     The emissive texture.
    /// </summary>
    [ProtoMember(10)]
    public MeshTextureSerializationRecord? EmissiveTexture { get; init; }

    /// <summary>
    ///     The transform for the emissive texture.
    /// </summary>
    [ProtoMember(11)]
    public MeshTextureTransformSerializationRecord? EmissiveTextureTransform { get; init; }

    /// <summary>
    ///     The metallic factor.
    /// </summary>
    [ProtoMember(12)]
    public double? Metallic { get; init; }

    /// <summary>
    ///     The metallic-roughness texture.
    /// </summary>
    [ProtoMember(13)]
    public MeshTextureSerializationRecord? MetallicRoughnessTexture { get; init; }

    /// <summary>
    ///     The ambient occlusion texture.
    /// </summary>
    [ProtoMember(14)]
    public MeshTextureSerializationRecord? OcclusionTexture { get; init; }

    /// <summary>
    ///     The transform for the occlusion texture.
    /// </summary>
    [ProtoMember(15)]
    public MeshTextureTransformSerializationRecord? OcclusionTextureTransform { get; init; }

    /// <summary>
    ///     The roughness factor.
    /// </summary>
    [ProtoMember(16)]
    public double? Roughness { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        if ((EmissiveColor != null) || (EmissiveTexture != null)
            || (EmissiveTextureTransform != null) || (Metallic != null)
            || (MetallicRoughnessTexture != null) || (OcclusionTexture != null)
            || (OcclusionTextureTransform != null) || (Roughness != null))
        {
            return ApplyId(new MeshMaterialMetallicRoughness(AlphaCutoff,
                AlphaMode is null ? null : AlphaMode.FromWireValue<Enums.AlphaMode>(),
                Color?.FromSerializationRecord() as MapColor,
                ColorTexture?.FromSerializationRecord() as MeshTexture,
                ColorTextureTransform?.FromSerializationRecord() as MeshTextureTransform,
                DoubleSided,
                EmissiveColor?.FromSerializationRecord() as MapColor,
                EmissiveTexture?.FromSerializationRecord() as MeshTexture,
                EmissiveTextureTransform?.FromSerializationRecord() as MeshTextureTransform,
                Metallic,
                MetallicRoughnessTexture?.FromSerializationRecord() as MeshTexture,
                NormalTexture?.FromSerializationRecord() as MeshTexture,
                NormalTextureTransform?.FromSerializationRecord() as MeshTextureTransform,
                OcclusionTexture?.FromSerializationRecord() as MeshTexture,
                OcclusionTextureTransform?.FromSerializationRecord() as MeshTextureTransform,
                Roughness));
        }

        return ApplyId(new MeshMaterial(AlphaCutoff,
            AlphaMode is null ? null : AlphaMode.FromWireValue<Enums.AlphaMode>(),
            Color?.FromSerializationRecord() as MapColor,
            ColorTexture?.FromSerializationRecord() as MeshTexture,
            ColorTextureTransform?.FromSerializationRecord() as MeshTextureTransform,
            DoubleSided,
            NormalTexture?.FromSerializationRecord() as MeshTexture,
            NormalTextureTransform?.FromSerializationRecord() as MeshTextureTransform));
    }
}

[ProtoContract(Name = "MeshComponentMaterialCollection")]
internal record
    MeshComponentMaterialCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    MeshComponentMaterialSerializationRecord>
{
    public MeshComponentMaterialCollectionSerializationRecord()
    {
    }

    public MeshComponentMaterialCollectionSerializationRecord(MeshComponentMaterialSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MeshComponentMaterialSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MeshTexture.
/// </summary>
[ProtoContract(Name = "MeshTexture")]
public record MeshTextureSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MeshTextureSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MeshTextureSerializationRecord with the specified values.
    /// </summary>
    public MeshTextureSerializationRecord(ImageDataSerializationRecord? imageData,
        string?[]? wrap,
        bool? transparent,
        string? url)
    {
        ImageData = imageData;
        Wrap = wrap;
        Transparent = transparent;
        Url = url;
    }

    /// <summary>
    ///     The image data for the texture.
    /// </summary>
    [ProtoMember(1)]
    public ImageDataSerializationRecord? ImageData { get; init; }

    /// <summary>
    ///     The wrap modes for the texture.
    /// </summary>
    [ProtoMember(2)]
    public string?[]? Wrap { get; init; }

    /// <summary>
    ///     Indicates whether the texture has transparency.
    /// </summary>
    [ProtoMember(3)]
    public bool? Transparent { get; init; }

    /// <summary>
    ///     The URL of the texture image.
    /// </summary>
    [ProtoMember(4)]
    public string? Url { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        SeparableWrapModes? wrapModes = null;

        if (Wrap != null)
        {
            if (Wrap.Length == 2)
            {
                var first = Wrap[0];
                var second = Wrap[1];

                wrapModes = new SeparableWrapModes(first is null ? null : first.FromWireValue<WrapMode>(),
                    second is null ? null : second.FromWireValue<WrapMode>());
            }
            else if (Wrap.Length == 1)
            {
                var value = Wrap[0];
                WrapMode? wrapVal = value is null ? null : value.FromWireValue<WrapMode>();
                wrapModes = new SeparableWrapModes(wrapVal, wrapVal);
            }
        }

        return ApplyId(new MeshTexture(null, ImageData?.FromSerializationRecord() as ImageData, wrapModes, Transparent,
            Url));
    }
}

[ProtoContract(Name = "MeshTextureCollection")]
internal record
    MeshTextureCollectionSerializationRecord : MapComponentCollectionSerializationRecord<MeshTextureSerializationRecord>
{
    public MeshTextureCollectionSerializationRecord()
    {
    }

    public MeshTextureCollectionSerializationRecord(MeshTextureSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MeshTextureSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for ImageData.
/// </summary>
[ProtoContract(Name = "ImageData")]
public record ImageDataSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ImageDataSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ImageDataSerializationRecord with the specified values.
    /// </summary>
    public ImageDataSerializationRecord(byte[] data,
        string colorSpace,
        long height,
        long width)
    {
        Data = data;
        ColorSpace = colorSpace;
        Height = height;
        Width = width;
    }

    /// <summary>
    ///     The raw image data bytes.
    /// </summary>
    [ProtoMember(1)]
    public byte[]? Data { get; init; }

    /// <summary>
    ///     The color space of the image.
    /// </summary>
    [ProtoMember(2)]
    public string? ColorSpace { get; init; }

    /// <summary>
    ///     The height of the image in pixels.
    /// </summary>
    [ProtoMember(3)]
    public long Height { get; init; }

    /// <summary>
    ///     The width of the image in pixels.
    /// </summary>
    [ProtoMember(4)]
    public long Width { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return new ImageData(Data ?? [], ColorSpace ?? string.Empty, Height, Width);
    }
}

/// <summary>
///     Protobuf serialization record for a collection of ImageData.
/// </summary>
[ProtoContract(Name = "ImageDataCollection")]
public record ImageDataCollectionSerializationRecord
    : MapComponentCollectionSerializationRecord<ImageDataSerializationRecord>
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ImageDataCollectionSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ImageDataCollectionSerializationRecord with the specified items.
    /// </summary>
    public ImageDataCollectionSerializationRecord(ImageDataSerializationRecord[] items)
    {
        Items = items;
    }

    /// <summary>
    ///     The collection of image data serialization records.
    /// </summary>
    [ProtoMember(1)]
    public sealed override ImageDataSerializationRecord[]? Items { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MeshTextureTransform.
/// </summary>
[ProtoContract(Name = "MeshTextureTransform")]
public record MeshTextureTransformSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MeshTextureTransformSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MeshTextureTransformSerializationRecord with the specified values.
    /// </summary>
    public MeshTextureTransformSerializationRecord(double[]? offset,
        double? rotation,
        double[]? scale)
    {
        Offset = offset;
        Rotation = rotation;
        Scale = scale;
    }

    /// <summary>
    ///     The UV offset values.
    /// </summary>
    [ProtoMember(1)]
    public double[]? Offset { get; init; }

    /// <summary>
    ///     The rotation angle in degrees.
    /// </summary>
    [ProtoMember(2)]
    public double? Rotation { get; init; }

    /// <summary>
    ///     The UV scale values.
    /// </summary>
    [ProtoMember(3)]
    public double[]? Scale { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return ApplyId(new MeshTextureTransform(Offset, Rotation, Scale));
    }
}

[ProtoContract(Name = "MeshTextureTransformCollection")]
internal record
    MeshTextureTransformCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    MeshTextureTransformSerializationRecord>
{
    public MeshTextureTransformCollectionSerializationRecord()
    {
    }

    public MeshTextureTransformCollectionSerializationRecord(MeshTextureTransformSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MeshTextureTransformSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MeshTransform.
/// </summary>
[ProtoContract(Name = "MeshTransform")]
public record MeshTransformSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MeshTransformSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MeshTransformSerializationRecord with the specified values.
    /// </summary>
    public MeshTransformSerializationRecord(double? rotationAngle,
        double[]? rotationAxis,
        double[]? scale,
        double[]? translation)
    {
        RotationAngle = rotationAngle;
        RotationAxis = rotationAxis;
        Scale = scale;
        Translation = translation;
    }

    /// <summary>
    ///     The rotation angle in degrees.
    /// </summary>
    [ProtoMember(1)]
    public double? RotationAngle { get; init; }

    /// <summary>
    ///     The rotation axis vector.
    /// </summary>
    [ProtoMember(2)]
    public double[]? RotationAxis { get; init; }

    /// <summary>
    ///     The scale factors.
    /// </summary>
    [ProtoMember(3)]
    public double[]? Scale { get; init; }

    /// <summary>
    ///     The translation vector.
    /// </summary>
    [ProtoMember(4)]
    public double[]? Translation { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return ApplyId(new MeshTransform(RotationAngle, RotationAxis, Scale, Translation));
    }
}

[ProtoContract(Name = "MeshTransformCollection")]
internal record
    MeshTransformCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    MeshTransformSerializationRecord>
{
    public MeshTransformCollectionSerializationRecord()
    {
    }

    public MeshTransformCollectionSerializationRecord(MeshTransformSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MeshTransformSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MeshVertexAttributes.
/// </summary>
[ProtoContract(Name = "MeshVertexAttributes")]
public record MeshVertexAttributesSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MeshVertexAttributesSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MeshVertexAttributesSerializationRecord with the specified values.
    /// </summary>
    public MeshVertexAttributesSerializationRecord(byte[]? color,
        double[]? normal,
        double[]? position,
        double[]? tangent,
        double[]? uv)
    {
        Color = color;
        Normal = normal;
        Position = position;
        Tangent = tangent;
        Uv = uv;
    }

    /// <summary>
    ///     The vertex colors as RGBA bytes.
    /// </summary>
    [ProtoMember(1)]
    public byte[]? Color { get; init; }

    /// <summary>
    ///     The vertex normals.
    /// </summary>
    [ProtoMember(2)]
    public double[]? Normal { get; init; }

    /// <summary>
    ///     The vertex positions.
    /// </summary>
    [ProtoMember(3)]
    public double[]? Position { get; init; }

    /// <summary>
    ///     The vertex tangents.
    /// </summary>
    [ProtoMember(4)]
    public double[]? Tangent { get; init; }

    /// <summary>
    ///     The texture coordinates.
    /// </summary>
    [ProtoMember(5)]
    public double[]? Uv { get; init; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return ApplyId(new MeshVertexAttributes(Color, Normal, Position, Tangent, Uv));
    }
}

[ProtoContract(Name = "MeshVertexAttributesCollection")]
internal record
    MeshVertexAttributesCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    MeshVertexAttributesSerializationRecord>
{
    public MeshVertexAttributesCollectionSerializationRecord()
    {
    }

    public MeshVertexAttributesCollectionSerializationRecord(MeshVertexAttributesSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MeshVertexAttributesSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for MeshVertexSpace.
/// </summary>
[ProtoContract(Name = "MeshVertexSpace")]
public record MeshVertexSpaceSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MeshVertexSpaceSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MeshVertexSpaceSerializationRecord with the specified values.
    /// </summary>
    public MeshVertexSpaceSerializationRecord(string? type,
        double[]? origin)
    {
        Type = type;
        Origin = origin;
    }

    /// <summary>
    ///     The vertex space type (local or georeferenced).
    /// </summary>
    [ProtoMember(1)]
    public string? Type { get; set; }

    /// <summary>
    ///     The origin coordinates of the vertex space.
    /// </summary>
    [ProtoMember(2)]
    public double[]? Origin { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return Type switch
        {
            "local" => new MeshLocalVertexSpace(Origin),
            "georeferenced" => new MeshGeoreferencedVertexSpace(Origin),
            _ => throw new NotSupportedException($"MeshVertexSpace type {Type} is not supported.")
        };
    }
}

[ProtoContract(Name = "MeshVertexSpaceCollection")]
internal record
    MeshVertexSpaceCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    MeshVertexSpaceSerializationRecord>
{
    public MeshVertexSpaceCollectionSerializationRecord()
    {
    }

    public MeshVertexSpaceCollectionSerializationRecord(MeshVertexSpaceSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override MeshVertexSpaceSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

[ProtoContract(Name = "ViewHitCollection")]
internal record
    ViewHitCollectionSerializationRecord : MapComponentCollectionSerializationRecord<ViewHitSerializationRecord>
{
    public ViewHitCollectionSerializationRecord()
    {
    }

    public ViewHitCollectionSerializationRecord(ViewHitSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override ViewHitSerializationRecord[]? Items { get; set; }

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for ViewHit.
/// </summary>
[ProtoContract(Name = "ViewHit")]
public record ViewHitSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ViewHitSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ViewHitSerializationRecord with the specified values.
    /// </summary>
    public ViewHitSerializationRecord(string? Type,
        GeometrySerializationRecord? MapPoint,
        GraphicSerializationRecord? Graphic,
        string? LayerId,
        double? Distance,
        MediaElementSerializationRecord? MediaElement = null,
        SourcePointSerializationRecord? SourcePoint = null,
        NetworkFeatureSerializationRecord? NetworkFeature = null)
    {
        this.Type = Type;
        this.MapPoint = MapPoint;
        this.Graphic = Graphic;
        this.LayerId = LayerId;
        this.Distance = Distance;
        this.MediaElement = MediaElement;
        this.SourcePoint = SourcePoint;
        this.NetworkFeature = NetworkFeature;
    }

    /// <summary>
    ///     The type of view hit (graphic, ground, etc.).
    /// </summary>
    [ProtoMember(1)]
    public string? Type { get; set; }

    /// <summary>
    ///     The map point of the hit.
    /// </summary>
    [ProtoMember(2)]
    public GeometrySerializationRecord? MapPoint { get; set; }

    /// <summary>
    ///     The graphic that was hit (if type is graphic).
    /// </summary>
    [ProtoMember(3)]
    public GraphicSerializationRecord? Graphic { get; set; }

    /// <summary>
    ///     The layer ID of the hit graphic.
    /// </summary>
    [ProtoMember(4)]
    public string? LayerId { get; set; }

    /// <summary>
    ///     The distance to the hit in meters.
    /// </summary>
    [ProtoMember(5)]
    public double? Distance { get; set; }

    /// <summary>
    ///     The media element associated with the hit (if any).
    /// </summary>
    [ProtoMember(6)]
    public MediaElementSerializationRecord? MediaElement { get; set; }

    /// <summary>
    ///    The source point of the hit (if any).
    /// </summary>
    [ProtoMember(7)]
    public SourcePointSerializationRecord? SourcePoint { get; set; }

    /// <summary>
    ///     The network feature associated with the hit (route hits only).
    /// </summary>
    [ProtoMember(8)]
    public NetworkFeatureSerializationRecord? NetworkFeature { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull || MapPoint is null || MapPoint.IsNull)
        {
            return null;
        }

        switch (Type)
        {
            case "graphic" when Graphic is null || Graphic.IsNull:
                return null;
            case "graphic":
            {
                Guid? layerId = null;

                if (Guid.TryParse(LayerId, out var layerGuid))
                {
                    layerId = layerGuid;
                }

                return new GraphicHit((Graphic)Graphic!.FromSerializationRecord()!, layerId,
                    (Point)MapPoint!.FromSerializationRecord()!, Distance);
            }
            case "media":
            {
                if (MediaElement?.FromSerializationRecord() is not IMediaElement element)
                {
                    return null;
                }

                return new MediaHit(Distance ?? 0d,
                    element,
                    Guid.TryParse(LayerId, out Guid mediaLayerGuid) ? mediaLayerGuid : Guid.Empty,
                    (Point)MapPoint.FromSerializationRecord()!,
                    SourcePoint?.FromSerializationRecord() as SourcePoint);
            }
            case "route":
            {
                if (NetworkFeature is null)
                {
                    return null;
                }

                // Stop, RouteInfo and the other network feature records do not implement
                // IMapViewRouteHitNetworkFeature yet, so the feature is null and the hit still carries its map
                // point and layer, as the reflection-based construction did before.
                var networkFeature = NetworkFeature.FromSerializationRecord() as IMapViewRouteHitNetworkFeature;

                return new RouteHit((Point)MapPoint.FromSerializationRecord()!,
                    networkFeature!,
                    Guid.TryParse(LayerId, out Guid routeLayerGuid) ? routeLayerGuid : Guid.Empty);
            }
            default:
                return null;
        }
    }
}

/// <summary>
///     Protobuf serialization record for HitTestResult, the return value of MapView/SceneView hitTest().
/// </summary>
[ProtoContract(Name = "HitTestResult")]
public record HitTestResultSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public HitTestResultSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new HitTestResultSerializationRecord with the specified values.
    /// </summary>
    public HitTestResultSerializationRecord(ScreenPointSerializationRecord? ScreenPoint,
        ViewHitSerializationRecord[]? Results,
        GroundIntersectionResultSerializationRecord? Ground = null)
    {
        this.ScreenPoint = ScreenPoint;
        this.Results = Results;
        this.Ground = Ground;
    }

    /// <summary>
    ///     The screen coordinates of the click on the view.
    /// </summary>
    [ProtoMember(1)]
    public ScreenPointSerializationRecord? ScreenPoint { get; set; }

    /// <summary>
    ///     The array of hit results returned from hitTest().
    /// </summary>
    [ProtoMember(2)]
    public ViewHitSerializationRecord[]? Results { get; set; }

    /// <summary>
    ///     The ground intersection result (SceneView only). Note: the current buildDotNetHitTestResult JS builder
    ///     does not populate this for the MapView HitTest path, so in practice it is null there.
    /// </summary>
    [ProtoMember(3)]
    public GroundIntersectionResultSerializationRecord? Ground { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        ScreenPoint screenPoint = ScreenPoint is null
            ? new ScreenPoint(0, 0)
            : new ScreenPoint(ScreenPoint.X, ScreenPoint.Y);

        IViewHit[] results = Results?
            .Select(r => r.FromSerializationRecord())
            .OfType<IViewHit>()
            .ToArray() ?? [];

        GroundIntersectionResult? ground = null;

        if (Ground is { IsNull: false, MapPoint: not null } groundRecord
            && groundRecord.MapPoint.FromSerializationRecord() is Point groundPoint)
        {
            ground = new GroundIntersectionResult(groundPoint, groundRecord.Distance);
        }

        return new HitTestResult(screenPoint, results) { Ground = ground };
    }
}

[ProtoContract(Name = "HitTestResultCollection")]
internal record
    HitTestResultCollectionSerializationRecord : MapComponentCollectionSerializationRecord<HitTestResultSerializationRecord>
{
    public HitTestResultCollectionSerializationRecord()
    {
    }

    public HitTestResultCollectionSerializationRecord(HitTestResultSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override HitTestResultSerializationRecord[]? Items { get; set; }

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for ScreenPoint (an x/y coordinate in the view). Distinct from
///     <see cref="SourcePointSerializationRecord" />, which carries a pixel in a georeferenced image, so a round trip
///     can tell the two coordinate spaces apart.
/// </summary>
[ProtoContract(Name = "ScreenPoint")]
public record ScreenPointSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ScreenPointSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ScreenPointSerializationRecord with the specified values.
    /// </summary>
    public ScreenPointSerializationRecord(double X, double Y)
    {
        this.X = X;
        this.Y = Y;
    }

    /// <summary>
    ///     The x coordinate.
    /// </summary>
    [ProtoMember(1)]
    public double X { get; set; }

    /// <summary>
    ///     The y coordinate.
    /// </summary>
    [ProtoMember(2)]
    public double Y { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        return new ScreenPoint(X, Y);
    }
}

[ProtoContract(Name = "ScreenPointCollection")]
internal record
    ScreenPointCollectionSerializationRecord : MapComponentCollectionSerializationRecord<ScreenPointSerializationRecord>
{
    public ScreenPointCollectionSerializationRecord()
    {
    }

    public ScreenPointCollectionSerializationRecord(ScreenPointSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override ScreenPointSerializationRecord[]? Items { get; set; }

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for GroundIntersectionResult (SceneView ground hit). Used as a nested member of
///     <see cref="HitTestResultSerializationRecord" />; GroundIntersectionResult itself is not independently
///     protobuf-registered, so it is reconstructed by its parent record rather than via FromSerializationRecord.
/// </summary>
[ProtoContract(Name = "GroundIntersectionResult")]
public record GroundIntersectionResultSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public GroundIntersectionResultSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new GroundIntersectionResultSerializationRecord with the specified values.
    /// </summary>
    public GroundIntersectionResultSerializationRecord(GeometrySerializationRecord? MapPoint, double Distance)
    {
        this.MapPoint = MapPoint;
        this.Distance = Distance;
    }

    /// <summary>
    ///     The point geometry where the ground was hit.
    /// </summary>
    [ProtoMember(1)]
    public GeometrySerializationRecord? MapPoint { get; set; }

    /// <summary>
    ///     The distance from the camera to the ground hit.
    /// </summary>
    [ProtoMember(2)]
    public double Distance { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    // GroundIntersectionResult is not IProtobufSerializable; it is reconstructed directly by
    // HitTestResultSerializationRecord.FromSerializationRecord, so this is never invoked.
    public override IProtobufSerializable? FromSerializationRecord() => null;
}

/// <summary>
///     Protobuf serialization record for MediaElementBase (ImageElement / VideoElement).
/// </summary>
[ProtoContract(Name = "MediaElement")]
public record MediaElementSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MediaElementSerializationRecord()
    {
    }

    /// <summary>
    ///     Parameterized constructor for building the serialization record.
    /// </summary>
    /// <param name="Type">
    ///     The media element type ("image" or "video").
    /// </param>
    /// <param name="Opacity">
    ///     The opacity of the media element.
    /// </param>
    /// <param name="AnimationOptions">
    ///     The animation options for the media element.
    /// </param>
    /// <param name="Georeference">
    ///     The georeference used to position the media element.
    /// </param>
    /// <param name="Image">
    ///     The image content for an image media element.
    /// </param>
    /// <param name="LayerId">
    ///     The identifier of the owning layer.
    /// </param>
    /// <param name="Video">
    ///     The video content for a video media element.
    /// </param>
    public MediaElementSerializationRecord(string? Type,
        double? Opacity,
        AnimationOptionsSerializationRecord? AnimationOptions,
        MediaElementBaseGeoreferenceSerializationRecord? Georeference,
        ImageElementImageSerializationRecord? Image,
        string? LayerId,
        VideoElementVideoSerializationRecord? Video)
    {
        this.Type = Type;
        this.Opacity = Opacity;
        this.AnimationOptions = AnimationOptions;
        this.Georeference = Georeference;
        this.Image = Image;
        this.LayerId = LayerId;
        this.Video = Video;
    }

    /// <summary>
    ///     The media element type ("image" or "video").
    /// </summary>
    [ProtoMember(1)]
    public string? Type { get; set; }

    /// <summary>
    ///     The opacity of the media element.
    /// </summary>
    [ProtoMember(2)]
    public double? Opacity { get; set; }

    /// <summary>
    ///     The animation options for the media element.
    /// </summary>
    [ProtoMember(3)]
    public AnimationOptionsSerializationRecord? AnimationOptions { get; set; }

    /// <summary>
    ///     The georeference used to position the media element.
    /// </summary>
    [ProtoMember(4)]
    public MediaElementBaseGeoreferenceSerializationRecord? Georeference { get; set; }

    /// <summary>
    ///     The image content for an image media element.
    /// </summary>
    [ProtoMember(5)]
    public ImageElementImageSerializationRecord? Image { get; set; }

    /// <summary>
    ///     The identifier of the owning layer.
    /// </summary>
    [ProtoMember(6)]
    public string? LayerId { get; set; }

    /// <summary>
    ///     The video content for a video media element.
    /// </summary>
    [ProtoMember(7)]
    public VideoElementVideoSerializationRecord? Video { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? layerId = LayerId is null ? null : Guid.Parse(LayerId);

        switch (Type)
        {
            case "image":
                return ApplyId(new ImageElement(Opacity,
                    AnimationOptions?.FromSerializationRecord() as AnimationOptions,
                    Georeference?.FromSerializationRecord() as IMediaElementBaseGeoreference,
                    Image?.FromSerializationRecord() as ImageElementImage,
                    layerId));

            case "video":
                return ApplyId(new VideoElement(Opacity,
                    Georeference?.FromSerializationRecord() as IMediaElementBaseGeoreference,
                    Video?.FromSerializationRecord() as VideoElementVideo,
                    layerId));
            default:
                return null;
        }
    }
}

/// <summary>
///     Protobuf serialization record for AnimationOptions.
/// </summary>
[ProtoContract(Name = "AnimationOptions")]
public record AnimationOptionsSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public AnimationOptionsSerializationRecord()
    {
    }

    /// <summary>
    ///     Parameterized constructor for building the serialization record.
    /// </summary>
    /// <param name="Duration">
    ///     The duration of the animation, in seconds.
    /// </param>
    /// <param name="Playing">
    ///     Whether the animation is currently playing.
    /// </param>
    /// <param name="RepeatDelay">
    ///     The delay between animation repeats, in seconds.
    /// </param>
    /// <param name="RepeatType">
    ///     The repeat behavior of the animation.
    /// </param>
    public AnimationOptionsSerializationRecord(double? Duration,
        bool? Playing,
        double? RepeatDelay,
        string? RepeatType)
    {
        this.Duration = Duration;
        this.Playing = Playing;
        this.RepeatDelay = RepeatDelay;
        this.RepeatType = RepeatType;
    }

    /// <summary>
    ///     The duration of the animation, in seconds.
    /// </summary>
    [ProtoMember(1)]
    public double? Duration { get; set; }

    /// <summary>
    ///     Whether the animation is currently playing.
    /// </summary>
    [ProtoMember(2)]
    public bool? Playing { get; set; }

    /// <summary>
    ///     The delay between animation repeats, in seconds.
    /// </summary>
    [ProtoMember(3)]
    public double? RepeatDelay { get; set; }

    /// <summary>
    ///     The repeat behavior of the animation.
    /// </summary>
    [ProtoMember(4)]
    public string? RepeatType { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        RepeatType? repeatType = RepeatType?.FromWireValue<RepeatType>();

        return new AnimationOptions(Duration, Playing, RepeatDelay, repeatType);
    }
}
[ProtoContract(Name = "AnimationOptionsCollection")]
internal record
    AnimationOptionsCollectionSerializationRecord : MapComponentCollectionSerializationRecord<AnimationOptionsSerializationRecord>
{
    public AnimationOptionsCollectionSerializationRecord()
    {
    }

    public AnimationOptionsCollectionSerializationRecord(AnimationOptionsSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override AnimationOptionsSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for the georeference of a media element. This is a discriminated union across all
///     implementers of IMediaElementBaseGeoreference (ExtentAndRotationGeoreference, CornersGeoreference,
///     ControlPointsGeoreference). The <see cref="Type" /> discriminator selects which
///     fields are populated.
/// </summary>
[ProtoContract(Name = "MediaElementBaseGeoreference")]
public record MediaElementBaseGeoreferenceSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public MediaElementBaseGeoreferenceSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new MediaElementBaseGeoreferenceSerializationRecord with the specified values.
    /// </summary>
    /// <param name="Type">
    ///     The georeference type discriminator ("extent-and-rotation", "corners", or "control-points").
    /// </param>
    /// <param name="Extent">
    ///     The extent of an extent-and-rotation georeference.
    /// </param>
    /// <param name="Rotation">
    ///     The rotation, in degrees, of an extent-and-rotation georeference.
    /// </param>
    /// <param name="BottomLeft">
    ///     The bottom left corner of a corners georeference.
    /// </param>
    /// <param name="BottomRight">
    ///     The bottom right corner of a corners georeference.
    /// </param>
    /// <param name="TopLeft">
    ///     The top left corner of a corners georeference.
    /// </param>
    /// <param name="TopRight">
    ///     The top right corner of a corners georeference.
    /// </param>
    /// <param name="ControlPoints">
    ///     The control points of a control-points georeference.
    /// </param>
    /// <param name="Width">
    ///     The width, in pixels, of the media element for a control-points georeference.
    /// </param>
    /// <param name="Height">
    ///     The height, in pixels, of the media element for a control-points georeference.
    /// </param>
    public MediaElementBaseGeoreferenceSerializationRecord(string? Type,
        GeometrySerializationRecord? Extent,
        double? Rotation,
        GeometrySerializationRecord? BottomLeft,
        GeometrySerializationRecord? BottomRight,
        GeometrySerializationRecord? TopLeft,
        GeometrySerializationRecord? TopRight,
        ControlPointSerializationRecord[]? ControlPoints,
        int? Width,
        int? Height)
    {
        this.Type = Type;
        this.Extent = Extent;
        this.Rotation = Rotation;
        this.BottomLeft = BottomLeft;
        this.BottomRight = BottomRight;
        this.TopLeft = TopLeft;
        this.TopRight = TopRight;
        this.ControlPoints = ControlPoints;
        this.Width = Width;
        this.Height = Height;
    }

    /// <summary>
    ///     The georeference type discriminator. Accepted values are "extent-and-rotation", "corners", and
    ///     "control-points"; the concrete type names (e.g. "ExtentAndRotationGeoreference") are also accepted.
    /// </summary>
    [ProtoMember(1)]
    public string? Type { get; set; }

    /// <summary>
    ///     The extent of an extent-and-rotation georeference.
    /// </summary>
    [ProtoMember(2)]
    public GeometrySerializationRecord? Extent { get; set; }

    /// <summary>
    ///     The rotation, in degrees, of an extent-and-rotation georeference.
    /// </summary>
    [ProtoMember(3)]
    public double? Rotation { get; set; }

    /// <summary>
    ///     The bottom left corner of a corners georeference.
    /// </summary>
    [ProtoMember(4)]
    public GeometrySerializationRecord? BottomLeft { get; set; }

    /// <summary>
    ///     The bottom right corner of a corners georeference.
    /// </summary>
    [ProtoMember(5)]
    public GeometrySerializationRecord? BottomRight { get; set; }

    /// <summary>
    ///     The top left corner of a corners georeference.
    /// </summary>
    [ProtoMember(6)]
    public GeometrySerializationRecord? TopLeft { get; set; }

    /// <summary>
    ///     The top right corner of a corners georeference.
    /// </summary>
    [ProtoMember(7)]
    public GeometrySerializationRecord? TopRight { get; set; }

    /// <summary>
    ///     The control points of a control-points georeference.
    /// </summary>
    [ProtoMember(8)]
    public ControlPointSerializationRecord[]? ControlPoints { get; set; }

    /// <summary>
    ///     The width, in pixels, of the media element for a control-points georeference.
    /// </summary>
    [ProtoMember(9)]
    public int? Width { get; set; }

    /// <summary>
    ///     The height, in pixels, of the media element for a control-points georeference.
    /// </summary>
    [ProtoMember(10)]
    public int? Height { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull || string.IsNullOrWhiteSpace(Type))
        {
            return null;
        }

        // Accept "extent-and-rotation", "extentAndRotation", and "ExtentAndRotationGeoreference" style discriminators.
        string discriminator = Type!.Replace("-", string.Empty).Replace("_", string.Empty).ToLowerInvariant();

        if (discriminator.EndsWith("georeference", StringComparison.Ordinal))
        {
            discriminator = discriminator[..^"georeference".Length];
        }

        switch (discriminator)
        {
            case "extentandrotation":
                return new ExtentAndRotationGeoreference(Rotation, Extent?.FromSerializationRecord() as Extent);

            case "corners":
                return new CornersGeoreference(BottomLeft?.FromSerializationRecord() as Point,
                    BottomRight?.FromSerializationRecord() as Point,
                    TopLeft?.FromSerializationRecord() as Point,
                    TopRight?.FromSerializationRecord() as Point);

            case "controlpoints":
                return new ControlPointsGeoreference(Height, Width, BuildControlPoints());

            default:
                throw new NotSupportedException($"MediaElementBaseGeoreference type {Type} is not supported.");
        }
    }

    /// <summary>
    ///     Builds the control point list passed to the ControlPointsGeoreference constructor.
    /// </summary>
    private List<ControlPoint>? BuildControlPoints()
    {
        if (ControlPoints is null) return null;

        return ControlPoints
            .Select(record => record.FromSerializationRecord())
            .OfType<ControlPoint>()
            .ToList();
    }
}

/// <summary>
///     Protobuf serialization record for a ControlPoint in a ControlPointsGeoreference.
/// </summary>
[ProtoContract(Name = "ControlPoint")]
public record ControlPointSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ControlPointSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ControlPointSerializationRecord with the specified values.
    /// </summary>
    /// <param name="MapPoint">
    ///     The coordinate of the control point in the map coordinate space.
    /// </param>
    /// <param name="SourcePoint">
    ///     The coordinate of the control point in the image coordinate space.
    /// </param>
    public ControlPointSerializationRecord(GeometrySerializationRecord? MapPoint,
        SourcePointSerializationRecord? SourcePoint)
    {
        this.MapPoint = MapPoint;
        this.SourcePoint = SourcePoint;
    }

    /// <summary>
    ///     The coordinate of the control point in the map coordinate space.
    /// </summary>
    [ProtoMember(1)]
    public GeometrySerializationRecord? MapPoint { get; set; }

    /// <summary>
    ///     The coordinate of the control point in the image coordinate space.
    /// </summary>
    [ProtoMember(2)]
    public SourcePointSerializationRecord? SourcePoint { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        // ArcGIS 5.x types sourcePoint as ScreenPoint, but it is a pixel in the georeferenced image, not a view
        // coordinate, so a custom rule keeps it SourcePoint.
        return new ControlPoint(MapPoint?.FromSerializationRecord() as Point,
            SourcePoint?.FromSerializationRecord() as SourcePoint);
    }
}

/// <summary>
///     Protobuf serialization record for the image content of an ImageElement.
/// </summary>
[ProtoContract(Name = "ImageElementImage")]
public record ImageElementImageSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public ImageElementImageSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new ImageElementImageSerializationRecord with the specified values.
    /// </summary>
    public ImageElementImageSerializationRecord(ImageDataSerializationRecord? ImageData, string? ImageString,
        string? LayerId)
    {
        this.ImageData = ImageData;
        this.ImageString = ImageString;
        this.LayerId = LayerId;
    }

    /// <summary>
    ///     The image content as raw image data (if provided).
    /// </summary>
    [ProtoMember(1)]
    public ImageDataSerializationRecord? ImageData { get; set; }

    /// <summary>
    ///     The image content as a URL or data string (if provided).
    /// </summary>
    [ProtoMember(2)]
    public string? ImageString { get; set; }

    /// <summary>
    ///     The GeoBlazor layer ID.
    /// </summary>
    [ProtoMember(3)]
    public string? LayerId { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        Guid? layerId = Guid.TryParse(LayerId, out Guid parsed) ? parsed : null;
        var imageData = ImageData?.FromSerializationRecord() as dymaptic.GeoBlazor.Model.ImageData;

        // ImageElement content lives in Core; the ElementReference variant is a DOM handle and is not serializable.
        // ImageElementImage(Guid? layerId, ElementReference? elementReference, ImageData? imageData, string? imageString)
        return ApplyId(new ImageElementImage(layerId, null, imageData, ImageString));
    }
}

/// <summary>
///     Protobuf serialization record for a collection of ImageElementImage.
/// </summary>
[ProtoContract(Name = "ImageElementImageCollection")]
internal record
    ImageElementImageCollectionSerializationRecord : MapComponentCollectionSerializationRecord<ImageElementImageSerializationRecord>
{
    public ImageElementImageCollectionSerializationRecord()
    {
    }

    public ImageElementImageCollectionSerializationRecord(ImageElementImageSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override ImageElementImageSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for the video content of a VideoElement.
/// </summary>
[ProtoContract(Name = "VideoElementVideo")]
public record VideoElementVideoSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public VideoElementVideoSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new VideoElementVideoSerializationRecord with the specified values.
    /// </summary>
    public VideoElementVideoSerializationRecord(string? VideoString, string? LayerId)
    {
        this.VideoString = VideoString;
        this.LayerId = LayerId;
    }

    /// <summary>
    ///     The video content as a URL or data string (if provided).
    /// </summary>
    [ProtoMember(1)]
    public string? VideoString { get; set; }

    /// <summary>
    ///     The GeoBlazor layer ID.
    /// </summary>
    [ProtoMember(2)]
    public string? LayerId { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        // The ElementReference variant is a DOM handle and is not serializable.
        Guid? layerId = Guid.TryParse(LayerId, out Guid parsed) ? parsed : null;

        return ApplyId(new VideoElementVideo(layerId, videoElementVideoString: VideoString));
    }
}

/// <summary>
///     Protobuf serialization record for SourcePoint.
/// </summary>
[ProtoContract(Name = "SourcePoint")]
public record SourcePointSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public SourcePointSerializationRecord()
    {
    }

    /// <summary>
    ///     Creates a new SourcePointSerializationRecord with the specified values.
    /// </summary>
    public SourcePointSerializationRecord(double X, double Y)
    {
        this.X = X;
        this.Y = Y;
    }

    /// <summary>
    ///     The x coordinate.
    /// </summary>
    [ProtoMember(1)]
    public double X { get; set; }

    /// <summary>
    ///     The y coordinate.
    /// </summary>
    [ProtoMember(2)]
    public double Y { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull)
        {
            return null;
        }

        // SourcePoint is constructed directly. (It was previously reached by reflection into the Pro assembly,
        // which always resolved to null and silently dropped the point.)
        return new SourcePoint(X, Y);
    }
}

[ProtoContract(Name = "SourcePointCollection")]
internal record
    SourcePointCollectionSerializationRecord : MapComponentCollectionSerializationRecord<SourcePointSerializationRecord>
{
    public SourcePointCollectionSerializationRecord()
    {
    }

    public SourcePointCollectionSerializationRecord(SourcePointSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override SourcePointSerializationRecord[]? Items { get; set; }

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for the network feature of a RouteHit. This is a discriminated union across all
///     implementers of IMapViewRouteHitNetworkFeature (Stop, RouteInfo, DirectionPoint, DirectionLine, PointBarrier,
///     PolylineBarrier, PolygonBarrier). The <see cref="Type" /> discriminator selects which fields are populated.
///     DateTime values are carried as Unix epoch milliseconds for JavaScript interop parity.
/// </summary>
[ProtoContract(Name = "NetworkFeature")]
public record NetworkFeatureSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public NetworkFeatureSerializationRecord()
    {
    }

    /// <summary>
    ///     The network feature type discriminator (e.g. "stop", "route-info", "direction-point").
    /// </summary>
    [ProtoMember(1)]
    public string? Type { get; set; }

    /// <summary>The geometry of the network feature.</summary>
    [ProtoMember(2)]
    public GeometrySerializationRecord? Geometry { get; set; }

    /// <summary>The popup template of the network feature.</summary>
    [ProtoMember(3)]
    public PopupTemplateSerializationRecord? PopupTemplate { get; set; }

    /// <summary>The name of the network feature.</summary>
    [ProtoMember(4)]
    public string? Name { get; set; }

    // RouteInfo
    /// <summary>RouteInfo: end time (Unix ms).</summary>
    [ProtoMember(5)]
    public long? EndTime { get; set; }

    /// <summary>RouteInfo: end time offset.</summary>
    [ProtoMember(6)]
    public double? EndTimeOffset { get; set; }

    /// <summary>RouteInfo: start time (Unix ms).</summary>
    [ProtoMember(7)]
    public long? StartTime { get; set; }

    /// <summary>RouteInfo: start time offset.</summary>
    [ProtoMember(8)]
    public double? StartTimeOffset { get; set; }

    /// <summary>RouteInfo: total distance.</summary>
    [ProtoMember(9)]
    public double? TotalDistance { get; set; }

    /// <summary>RouteInfo: total duration.</summary>
    [ProtoMember(10)]
    public double? TotalDuration { get; set; }

    // DirectionPoint
    /// <summary>DirectionPoint: arrival time (Unix ms).</summary>
    [ProtoMember(11)]
    public long? ArrivalTime { get; set; }

    /// <summary>DirectionPoint: arrival time offset.</summary>
    [ProtoMember(12)]
    public double? ArrivalTimeOffset { get; set; }

    /// <summary>DirectionPoint: direction point type.</summary>
    [ProtoMember(13)]
    public string? DirectionPointType { get; set; }

    /// <summary>DirectionPoint: display text.</summary>
    [ProtoMember(14)]
    public string? DisplayText { get; set; }

    /// <summary>DirectionPoint / Stop: sequence.</summary>
    [ProtoMember(15)]
    public double? Sequence { get; set; }

    // DirectionLine
    /// <summary>DirectionLine: direction line type.</summary>
    [ProtoMember(16)]
    public string? DirectionLineType { get; set; }

    /// <summary>DirectionLine: distance.</summary>
    [ProtoMember(17)]
    public double? Distance { get; set; }

    /// <summary>DirectionLine: duration.</summary>
    [ProtoMember(18)]
    public double? Duration { get; set; }

    // PointBarrier
    /// <summary>PointBarrier: barrier type.</summary>
    [ProtoMember(19)]
    public string? PointBarrierType { get; set; }

    /// <summary>PointBarrier: full edge type.</summary>
    [ProtoMember(20)]
    public string? FullEdge { get; set; }

    // Polyline / Polygon barrier
    /// <summary>Polyline/Polygon barrier: barrier type.</summary>
    [ProtoMember(21)]
    public string? PolygonBarrierType { get; set; }

    // Stop
    /// <summary>Stop: arrive time (Unix ms).</summary>
    [ProtoMember(22)]
    public long? ArriveTime { get; set; }

    /// <summary>Stop: arrive time offset.</summary>
    [ProtoMember(23)]
    public double? ArriveTimeOffset { get; set; }

    /// <summary>Stop: curb approach.</summary>
    [ProtoMember(24)]
    public string? CurbApproach { get; set; }

    /// <summary>Stop: depart time (Unix ms).</summary>
    [ProtoMember(25)]
    public long? DepartTime { get; set; }

    /// <summary>Stop: depart time offset.</summary>
    [ProtoMember(26)]
    public double? DepartTimeOffset { get; set; }

    /// <summary>Stop: location type.</summary>
    [ProtoMember(27)]
    public string? LocationType { get; set; }

    /// <summary>Stop: status.</summary>
    [ProtoMember(28)]
    public string? Status { get; set; }

    /// <summary>Stop: time window end (Unix ms).</summary>
    [ProtoMember(29)]
    public long? TimeWindowEnd { get; set; }

    /// <summary>Stop: time window start (Unix ms).</summary>
    [ProtoMember(30)]
    public long? TimeWindowStart { get; set; }

    /// <inheritdoc />
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts a nullable DateTime to Unix epoch milliseconds.
    /// </summary>
    public static long? ToUnixMs(DateTime? value) => value is null
        ? null
        : new DateTimeOffset(DateTime.SpecifyKind(value.Value, DateTimeKind.Utc)).ToUnixTimeMilliseconds();

    /// <summary>
    ///     Converts Unix epoch milliseconds back to a DateTime (UTC).
    /// </summary>
    public static DateTime? FromUnixMs(long? value) => value is null
        ? null
        : DateTimeOffset.FromUnixTimeMilliseconds(value.Value).UtcDateTime;

    /// <inheritdoc />
    public override IProtobufSerializable? FromSerializationRecord()
    {
        if (IsNull || Type is null)
        {
            return null;
        }

        // The network feature records expose init-only properties, so the reflection setters below fill them in
        // after construction.
        object result = Type switch
        {
            "stop" => new Stop(),
            "route-info" => new RouteInfo(),
            "direction-point" => new DirectionPoint(),
            "direction-line" => new DirectionLine(),
            "point-barrier" => new PointBarrier(),
            "polyline-barrier" => new PolylineBarrier(),
            "polygon-barrier" => new PolygonBarrier(),
            _ => throw new ArgumentOutOfRangeException(nameof(Type), Type, "Unknown network feature type")
        };

        Type t = result.GetType();

        // Shared properties
        CimReflectionHelpers.SetRecordProp(t, result, "Geometry", Geometry);
        CimReflectionHelpers.SetRecordProp(t, result, "PopupTemplate", PopupTemplate);
        CimReflectionHelpers.SetProp(t, result, "Name", Name);
        CimReflectionHelpers.SetProp(t, result, "Sequence", Sequence);

        switch (Type)
        {
            case "route-info":
                CimReflectionHelpers.SetProp(t, result, "EndTime", FromUnixMs(EndTime));
                CimReflectionHelpers.SetProp(t, result, "EndTimeOffset", EndTimeOffset);
                CimReflectionHelpers.SetProp(t, result, "StartTime", FromUnixMs(StartTime));
                CimReflectionHelpers.SetProp(t, result, "StartTimeOffset", StartTimeOffset);
                CimReflectionHelpers.SetProp(t, result, "TotalDistance", TotalDistance);
                CimReflectionHelpers.SetProp(t, result, "TotalDuration", TotalDuration);

                break;
            case "direction-point":
                CimReflectionHelpers.SetProp(t, result, "ArrivalTime", FromUnixMs(ArrivalTime));
                CimReflectionHelpers.SetProp(t, result, "ArrivalTimeOffset", ArrivalTimeOffset);
                CimReflectionHelpers.SetEnum(t, result, "DirectionPointType", DirectionPointType);
                CimReflectionHelpers.SetProp(t, result, "DisplayText", DisplayText);

                break;
            case "direction-line":
                CimReflectionHelpers.SetEnum(t, result, "DirectionLineType", DirectionLineType);
                CimReflectionHelpers.SetProp(t, result, "Distance", Distance);
                CimReflectionHelpers.SetProp(t, result, "Duration", Duration);

                break;
            case "point-barrier":
                CimReflectionHelpers.SetEnum(t, result, "BarrierType", PointBarrierType);
                CimReflectionHelpers.SetEnum(t, result, "FullEdge", FullEdge);

                break;
            case "polyline-barrier":
            case "polygon-barrier":
                CimReflectionHelpers.SetEnum(t, result, "BarrierType", PolygonBarrierType);

                break;
            case "stop":
                CimReflectionHelpers.SetProp(t, result, "ArriveTime", FromUnixMs(ArriveTime));
                CimReflectionHelpers.SetProp(t, result, "ArriveTimeOffset", ArriveTimeOffset);
                CimReflectionHelpers.SetEnum(t, result, "CurbApproach", CurbApproach);
                CimReflectionHelpers.SetProp(t, result, "DepartTime", FromUnixMs(DepartTime));
                CimReflectionHelpers.SetProp(t, result, "DepartTimeOffset", DepartTimeOffset);
                CimReflectionHelpers.SetEnum(t, result, "LocationType", LocationType);
                CimReflectionHelpers.SetEnum(t, result, "Status", Status);
                CimReflectionHelpers.SetProp(t, result, "TimeWindowEnd", FromUnixMs(TimeWindowEnd));
                CimReflectionHelpers.SetProp(t, result, "TimeWindowStart", FromUnixMs(TimeWindowStart));

                break;
        }

        return ApplyId(result as IProtobufSerializable);
    }
}

/// <summary>
///     Protobuf serialization record for CIMSymbolReference.
/// </summary>
[ProtoContract(Name = "CIMSymbolReference")]
public record CIMSymbolReferenceSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public CIMSymbolReferenceSerializationRecord()
    {
    }

    /// <summary>
    ///     The maximum distance at which symbols are visible.
    /// </summary>
    [ProtoMember(1)]
    public double? MaxDistance { get; init; }

    /// <summary>
    ///     The maximum scale the symbol reference should be displayed.
    /// </summary>
    [ProtoMember(2)]
    public double? MaxScale { get; init; }

    /// <summary>
    ///     The minimum distance at which symbols are visible.
    /// </summary>
    [ProtoMember(3)]
    public double? MinDistance { get; init; }

    /// <summary>
    ///     The minimum scale the symbol reference should be displayed.
    /// </summary>
    [ProtoMember(4)]
    public double? MinScale { get; init; }

    /// <summary>
    ///     The primitive overrides.
    /// </summary>
    [ProtoMember(5)]
    public CIMPrimitiveOverrideSerializationRecord[]? PrimitiveOverrides { get; init; }

    /// <summary>
    ///     An array of scale dependent sizes.
    /// </summary>
    [ProtoMember(6)]
    public CIMScaleDependentSizeVariationSerializationRecord[]? ScaleDependentSizeVariation { get; init; }

    /// <summary>
    ///     The style path. Reserved for future use.
    /// </summary>
    [ProtoMember(7)]
    public string? StylePath { get; init; }

    /// <summary>
    ///     The symbol.
    /// </summary>
    [ProtoMember(8)]
    public CIMSymbolBaseSerializationRecord? Symbol { get; init; }

    /// <summary>
    ///     The symbol name.
    /// </summary>
    [ProtoMember(9)]
    public string? SymbolName { get; init; }

    /// <summary>
    ///     The CIM type discriminator, <c>CIMSymbolReference</c>.
    /// </summary>
    /// <remarks>
    ///     ArcGIS reads this member: <c>CIMSymbol.collectRequiredFields</c> only walks <c>data.primitiveOverrides</c>
    ///     when <c>data.type === "CIMSymbolReference"</c>, and that walk is what registers the Arcade expression
    ///     fields a symbol layer's primitive overrides reference. C# declares it on the component, but a Graphic on
    ///     a GraphicsLayer travels as protobuf, so the discriminator has to be on the wire record as well or the
    ///     payload ArcGIS builds has no type at all.
    /// </remarks>
    [ProtoMember(10)]
    public string? Type { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMSymbolReference.
    /// </summary>
    public override IProtobufSerializable? FromSerializationRecord()
    {
        List<CIMPrimitiveOverride>? primitiveOverrides = PrimitiveOverrides is { Length: > 0 }
            ? PrimitiveOverrides
                .Select(po => po.FromSerializationRecord())
                .OfType<CIMPrimitiveOverride>()
                .ToList()
            : null;

        List<CIMScaleDependentSizeVariation>? scaleDependentSizeVariation = ScaleDependentSizeVariation is
            { Length: > 0 }
            ? ScaleDependentSizeVariation
                .Select(sds => sds.FromSerializationRecord())
                .OfType<CIMScaleDependentSizeVariation>()
                .ToList()
            : null;

        return ApplyId(new CIMSymbolReference(MaxDistance, MaxScale, MinDistance, MinScale,
            primitiveOverrides, scaleDependentSizeVariation,
            StylePath, Symbol?.FromSerializationRecord() as ICIMSymbolUnion, SymbolName));
    }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }
}
[ProtoContract(Name = "CIMSymbolReferenceCollection")]
internal record
    CIMSymbolReferenceCollectionSerializationRecord : MapComponentCollectionSerializationRecord<CIMSymbolReferenceSerializationRecord>
{
    public CIMSymbolReferenceCollectionSerializationRecord()
    {
    }

    public CIMSymbolReferenceCollectionSerializationRecord(CIMSymbolReferenceSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override CIMSymbolReferenceSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for CIMSymbolBase and its concrete symbol subtypes.
/// </summary>
[ProtoContract(Name = "CIMSymbolBase")]
public record CIMSymbolBaseSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public CIMSymbolBaseSerializationRecord()
    {
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimmultilayersymbol#cimmultilayersymbol.effects-property">GeoBlazor Docs</a>
    ///     The geometric effects that are applied to the symbol.
    /// </summary>
    [ProtoMember(1)]
    public IReadOnlyList<CIMGeometricEffectBaseSerializationRecord>? Effects { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimmultilayersymbol#cimmultilayersymbol.symbollayers-property">GeoBlazor Docs</a>
    ///     The symbol layers. Symbol layers are the components that make up a symbol. A symbol layer is represented by a stroke, fill, marker, or procedural symbol layer.
    /// </summary>
    [ProtoMember(2)]
    public IReadOnlyList<CIMSymbolLayerBaseSerializationRecord>? SymbolLayers { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimmultilayersymbol#cimmultilayersymbol.thumbnailuri-property">GeoBlazor Docs</a>
    ///     The representative image of the symbol.
    /// </summary>
    [ProtoMember(3)]
    public string? ThumbnailURI { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimmultilayersymbol#cimmultilayersymbol.userealworldsymbolsizes-property">GeoBlazor Docs</a>
    ///     A value indicating whether the symbol size properties are rendered using real world units or page units. When set to true the symbol will draw using real world units (e.g. meters).
    /// </summary>
    [ProtoMember(4)]
    public bool? UseRealWorldSymbolSizes { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimlinesymbol#cimlinesymbol.color-property">GeoBlazor Docs</a>
    ///     The color of the symbol.
    ///     default "black"
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-Symbol.html#color">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ProtoMember(5)]
    public MapColorSerializationRecord? Color { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimpointsymbol#cimpointsymbol.angle-property">GeoBlazor Docs</a>
    ///     The amount of variation applied to the symbol, measured in degrees, propagated cumulatively to all marker symbols.
    /// </summary>
    [ProtoMember(6)]
    public double? Angle { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimpointsymbol#cimpointsymbol.anglealignment-property">GeoBlazor Docs</a>
    ///     Whether point symbols align to the map or to the display when a rotation is applied to the map.
    /// </summary>
    [ProtoMember(7)]
    public string? AngleAlignment { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimpointsymbol#cimpointsymbol.animations-property">GeoBlazor Docs</a>
    ///     Gets or sets the collection of symbol animations that define how the point symbol behaves over time.
    /// </summary>
    [ProtoMember(8)]
    public IReadOnlyList<CIMSymbolAnimationBaseSerializationRecord>? Animations { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimpointsymbol#cimpointsymbol.callout-property">GeoBlazor Docs</a>
    ///     The callout of the point symbol.
    /// </summary>
    [ProtoMember(9)]
    public CIMCalloutBaseSerializationRecord? Callout { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimpointsymbol#cimpointsymbol.halosize-property">GeoBlazor Docs</a>
    ///     The size of the halo that extends beyond the symbol shape.
    /// </summary>
    [ProtoMember(10)]
    public double? HaloSize { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimpointsymbol#cimpointsymbol.halosymbol-property">GeoBlazor Docs</a>
    ///     The polygon symbol that is used to draw the halo for a point symbol.
    /// </summary>
    [ProtoMember(11)]
    public CIMSymbolBaseSerializationRecord? HaloSymbol { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimpointsymbol#cimpointsymbol.primitivename-property">GeoBlazor Docs</a>
    ///     The primitive name.
    /// </summary>
    [ProtoMember(12)]
    public string? PrimitiveName { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimpointsymbol#cimpointsymbol.scalex-property">GeoBlazor Docs</a>
    ///     The X scale which changes the width of the symbol without changing the height (or depth in 3D), as a ratio.
    /// </summary>
    [ProtoMember(13)]
    public double? ScaleX { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimpointsymbol#cimpointsymbol.symbol3dproperties-property">GeoBlazor Docs</a>
    ///     The collection of symbol properties that apply when the symbol is used in a 3D context.
    /// </summary>
    [ProtoMember(14)]
    public CIM3DSymbolPropertiesSerializationRecord? Symbol3DProperties { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.anglex-property">GeoBlazor Docs</a>
    ///     The amount of rotation of the text symbol around the X axis, measured in degrees, around the geometry. This type of rotation is also referred to as tilt. It is applied in 3D.
    /// </summary>
    [ProtoMember(15)]
    public double? AngleX { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.angley-property">GeoBlazor Docs</a>
    ///     The amount of rotation of the text symbol around the Y axis, measured in degrees, around the geometry. This type of rotation is also referred to as roll. It is applied in 3D.
    /// </summary>
    [ProtoMember(16)]
    public double? AngleY { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.billboardmode3d-property">GeoBlazor Docs</a>
    ///     The billboard mode of the text symbol.
    /// </summary>
    [ProtoMember(17)]
    public string? BillboardMode3D { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.blockprogression-property">GeoBlazor Docs</a>
    ///     The direction in which multi-line text is stacked.
    /// </summary>
    [ProtoMember(18)]
    public string? BlockProgression { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.compatibilitymode-property">GeoBlazor Docs</a>
    ///     A value indicating whether to draw the text in a fashion compatible with ArcMap.
    /// </summary>
    [ProtoMember(19)]
    public bool? CompatibilityMode { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.countryiso-property">GeoBlazor Docs</a>
    ///     The ISO code for the base country of the text.
    /// </summary>
    [ProtoMember(20)]
    public string? CountryISO { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.depth3d-property">GeoBlazor Docs</a>
    ///     The depth of the glyph when drawn in 3D. This is an extrusion of the characters of the text in the Z axis.
    /// </summary>
    [ProtoMember(21)]
    public double? Depth3D { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.drawglyphsasgeometry-property">GeoBlazor Docs</a>
    ///     A value indicating whether fonts that are drawn as rasters at some scales to draw as vectors instead.
    /// </summary>
    [ProtoMember(22)]
    public bool? DrawGlyphsAsGeometry { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.drawsofthyphen-property">GeoBlazor Docs</a>
    ///     A value indicating whether soft hyphens should be drawn. Soft hyphens are invisible markers that indicate where a hyphenated break is allowed within the text. They are only drawn if there is word wrapping at the end of a line.
    /// </summary>
    [ProtoMember(23)]
    public bool? DrawSoftHyphen { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.extrapolatebaselines-property">GeoBlazor Docs</a>
    ///     A value indicating whether the baseline of the text geometry should be expanded in the same manner as the existing geometry if the text extends beyond the baseline.
    /// </summary>
    [ProtoMember(24)]
    public bool? ExtrapolateBaselines { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.flipangle-property">GeoBlazor Docs</a>
    ///     The angle (in degrees from vertical) at which point rotated text is flipped (mirrored) in place.
    /// </summary>
    [ProtoMember(25)]
    public double? FlipAngle { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.fonteffects-property">GeoBlazor Docs</a>
    ///     Whether the text is drawn as subscript or superscript.
    /// </summary>
    [ProtoMember(26)]
    public string? FontEffects { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.fontencoding-property">GeoBlazor Docs</a>
    ///     The font encoding.
    /// </summary>
    [ProtoMember(27)]
    public string? FontEncoding { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.fontfamilyname-property">GeoBlazor Docs</a>
    ///     The font family name of the font. e.g. Comic Sans.
    /// </summary>
    [ProtoMember(28)]
    public string? FontFamilyName { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.fontstylename-property">GeoBlazor Docs</a>
    ///     The style name for the font family. e.g. Regular, Bold, or Italic.
    /// </summary>
    [ProtoMember(29)]
    public string? FontStyleName { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.fonttype-property">GeoBlazor Docs</a>
    ///     The type of font that the font family/style name reference.
    /// </summary>
    [ProtoMember(30)]
    public string? FontType { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.glyphrotation-property">GeoBlazor Docs</a>
    ///     An additional rotation that is applied to the individual glyphs contained in the text. This is applied to the individual glyphs whereas Angle, AngleX and AngleY are affect how the entire text string is oriented.
    /// </summary>
    [ProtoMember(31)]
    public double? GlyphRotation { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.height-property">GeoBlazor Docs</a>
    ///     The size of the text in points.
    /// </summary>
    [ProtoMember(32)]
    public double? Height { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.hinting-property">GeoBlazor Docs</a>
    ///     If hinting from the font is used for text rendering. Hinting is information included with most fonts to effectively fit the vector glyphs of the font into the raster grid onto which they are displayed.
    /// </summary>
    [ProtoMember(33)]
    public string? Hinting { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.horizontalalignment-property">GeoBlazor Docs</a>
    ///     The alignment type used to align the text to the geometry horizontally. Affects which side of a point geometry the point text is drawn or which end of a line it is drawn close to. Commonly used to define how stacked text appears.
    /// </summary>
    [ProtoMember(34)]
    public string? HorizontalAlignment { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.indentafter-property">GeoBlazor Docs</a>
    ///     How many points to indent the text back from the end of the baseline.
    /// </summary>
    [ProtoMember(35)]
    public double? IndentAfter { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.indentbefore-property">GeoBlazor Docs</a>
    ///     How many points to indent the text from the beginning of the baseline.
    /// </summary>
    [ProtoMember(36)]
    public double? IndentBefore { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.indentfirstline-property">GeoBlazor Docs</a>
    ///     How many points to indent the text from the beginning of the baseline for the first line only.
    /// </summary>
    [ProtoMember(37)]
    public double? IndentFirstLine { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.kerning-property">GeoBlazor Docs</a>
    ///     A value indicating whether the text is drawn with metric kerning, which adjusts the spacing between individual letter forms.
    /// </summary>
    [ProtoMember(38)]
    public bool? Kerning { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.languageiso-property">GeoBlazor Docs</a>
    ///     Whether the ISO code for the base language of the text.
    /// </summary>
    [ProtoMember(39)]
    public string? LanguageISO { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.letterspacing-property">GeoBlazor Docs</a>
    ///     The additional spacing that is added to each glyph beyond what is defined by its character box in the font. Value indicates the percentage of a glyph's width. Also known as tracking.
    /// </summary>
    [ProtoMember(40)]
    public double? LetterSpacing { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.letterwidth-property">GeoBlazor Docs</a>
    ///     The width that is added to each glyph beyond what is defined by its character box in its font. This is a percentage of the original glyph.
    /// </summary>
    [ProtoMember(41)]
    public double? LetterWidth { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.ligatures-property">GeoBlazor Docs</a>
    ///     A value indicating whether text is to be drawn with ligatures, which occur when two or more letters or portions of letters are joined to form a single glyph.
    /// </summary>
    [ProtoMember(42)]
    public bool? Ligatures { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.linegap-property">GeoBlazor Docs</a>
    ///     The spacing between lines of text. This is also known as leading or line spacing.
    /// </summary>
    [ProtoMember(43)]
    public double? LineGap { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.linegaptype-property">GeoBlazor Docs</a>
    ///     The type of line gap that is applied.
    /// </summary>
    [ProtoMember(44)]
    public string? LineGapType { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.offsetx-property">GeoBlazor Docs</a>
    ///     The X offset.
    /// </summary>
    [ProtoMember(45)]
    public double? OffsetX { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.offsety-property">GeoBlazor Docs</a>
    ///     The Y offset.
    /// </summary>
    [ProtoMember(46)]
    public double? OffsetY { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.offsetz-property">GeoBlazor Docs</a>
    ///     The Z offset.
    /// </summary>
    [ProtoMember(47)]
    public double? OffsetZ { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.overprint-property">GeoBlazor Docs</a>
    ///     A value indicating whether or not the symbol should overprint in press printing.
    /// </summary>
    [ProtoMember(48)]
    public bool? Overprint { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.shadowcolor-property">GeoBlazor Docs</a>
    ///     The color of the shadow that is defined for the text symbol. The shadow is drawn as an offset copy of the text.
    /// </summary>
    [ProtoMember(49)]
    public IReadOnlyList<double>? ShadowColor { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.shadowoffsetx-property">GeoBlazor Docs</a>
    ///     The shadow offset from the text symbol in the horizontal direction. If X and Y are zero, no shadow is drawn.
    /// </summary>
    [ProtoMember(50)]
    public double? ShadowOffsetX { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.shadowoffsety-property">GeoBlazor Docs</a>
    ///     The shadow offset from the text symbol in the vertical direction. If X and Y are zero, no shadow is drawn.
    /// </summary>
    [ProtoMember(51)]
    public double? ShadowOffsetY { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.smallcaps-property">GeoBlazor Docs</a>
    ///     A value indicating whether the text should be drawn as Small Capitals, where lower case text is converted to small caps and upper case text is left as upper case.
    /// </summary>
    [ProtoMember(52)]
    public bool? SmallCaps { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.strikethrough-property">GeoBlazor Docs</a>
    ///     A value indicating whether to draw the text with a strike through it.
    /// </summary>
    [ProtoMember(53)]
    public bool? Strikethrough { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.symbol-property">GeoBlazor Docs</a>
    ///     The polygon symbol that is used to draw the glyphs of the text.
    /// </summary>
    [ProtoMember(54)]
    public CIMSymbolBaseSerializationRecord? Symbol { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.textcase-property">GeoBlazor Docs</a>
    ///     The letter case used to draw the text.
    /// </summary>
    [ProtoMember(55)]
    public string? TextCase { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.textdirection-property">GeoBlazor Docs</a>
    ///     The base text direction to draw the text.
    /// </summary>
    [ProtoMember(56)]
    public string? TextDirection { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.underline-property">GeoBlazor Docs</a>
    ///     A value indicating whether to draw the text with an underline.
    /// </summary>
    [ProtoMember(57)]
    public bool? Underline { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.verticalalignment-property">GeoBlazor Docs</a>
    ///     The vertical alignment of the text.
    /// </summary>
    [ProtoMember(58)]
    public string? VerticalAlignment { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.verticalglyphorientation-property">GeoBlazor Docs</a>
    ///     The orientation for the non-vertical text in a vertical layout. For example, an English fragment in a Japanese text.
    /// </summary>
    [ProtoMember(59)]
    public string? VerticalGlyphOrientation { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.cimtextsymbol#cimtextsymbol.wordspacing-property">GeoBlazor Docs</a>
    ///     The additional spacing that is added to between the words of the text string. 100% indicates that regular spacing is used.
    /// </summary>
    [ProtoMember(60)]
    public double? WordSpacing { get; set; }

    /// <summary>
    ///     Discriminator identifying which concrete CIMSymbolBase subtype this record represents.
    /// </summary>
    [ProtoMember(61)]
    public CIMSymbolBaseType Type { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMSymbolBase subtype.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        // The CIM symbol classes take no constructor arguments, so the reflection setters below fill in their
        // properties after construction.
        CIMSymbolBase result = Type switch
        {
            CIMSymbolBaseType.CIMLineSymbol => new CIMLineSymbol(),
            CIMSymbolBaseType.CIMPolygonSymbol => new CIMPolygonSymbol(),
            CIMSymbolBaseType.CIMPointSymbol => new CIMPointSymbol(),
            CIMSymbolBaseType.CIMTextSymbol => new CIMTextSymbol(),
            _ => new CIMSymbolBase()
        };

        Type symbolType = result.GetType();

        switch (Type)
        {
            case CIMSymbolBaseType.CIMLineSymbol:
            case CIMSymbolBaseType.CIMPolygonSymbol:
                // Multi-layer symbol shared properties.
                CimReflectionHelpers.SetRecordList(symbolType, result, "Effects", Effects);
                CimReflectionHelpers.SetRecordList(symbolType, result, "SymbolLayers", SymbolLayers);
                CimReflectionHelpers.SetProp(symbolType, result, "ThumbnailURI", ThumbnailURI);
                CimReflectionHelpers.SetProp(symbolType, result, "UseRealWorldSymbolSizes", UseRealWorldSymbolSizes);
                CimReflectionHelpers.SetRecordProp(symbolType, result, "Color", Color);

                break;
            case CIMSymbolBaseType.CIMPointSymbol:
                CimReflectionHelpers.SetRecordList(symbolType, result, "Effects", Effects);
                CimReflectionHelpers.SetRecordList(symbolType, result, "SymbolLayers", SymbolLayers);
                CimReflectionHelpers.SetProp(symbolType, result, "ThumbnailURI", ThumbnailURI);
                CimReflectionHelpers.SetProp(symbolType, result, "UseRealWorldSymbolSizes", UseRealWorldSymbolSizes);
                CimReflectionHelpers.SetRecordProp(symbolType, result, "Color", Color);
                CimReflectionHelpers.SetProp(symbolType, result, "Angle", Angle);
                CimReflectionHelpers.SetEnum(symbolType, result, "AngleAlignment", AngleAlignment);
                CimReflectionHelpers.SetRecordList(symbolType, result, "Animations", Animations);
                CimReflectionHelpers.SetRecordProp(symbolType, result, "Callout", Callout);
                CimReflectionHelpers.SetProp(symbolType, result, "HaloSize", HaloSize);
                CimReflectionHelpers.SetRecordProp(symbolType, result, "HaloSymbol", HaloSymbol);
                CimReflectionHelpers.SetProp(symbolType, result, "PrimitiveName", PrimitiveName);
                CimReflectionHelpers.SetProp(symbolType, result, "ScaleX", ScaleX);
                CimReflectionHelpers.SetRecordProp(symbolType, result, "Symbol3DProperties", Symbol3DProperties);

                break;
            case CIMSymbolBaseType.CIMTextSymbol:
                CimReflectionHelpers.SetRecordProp(symbolType, result, "Color", Color);
                CimReflectionHelpers.SetProp(symbolType, result, "Angle", Angle);
                CimReflectionHelpers.SetProp(symbolType, result, "HaloSize", HaloSize);
                CimReflectionHelpers.SetRecordProp(symbolType, result, "HaloSymbol", HaloSymbol);
                CimReflectionHelpers.SetRecordProp(symbolType, result, "Callout", Callout);
                CimReflectionHelpers.SetRecordProp(symbolType, result, "Symbol3DProperties", Symbol3DProperties);
                CimReflectionHelpers.SetProp(symbolType, result, "AngleX", AngleX);
                CimReflectionHelpers.SetProp(symbolType, result, "AngleY", AngleY);
                CimReflectionHelpers.SetEnum(symbolType, result, "BillboardMode3D", BillboardMode3D);
                CimReflectionHelpers.SetEnum(symbolType, result, "BlockProgression", BlockProgression);
                CimReflectionHelpers.SetProp(symbolType, result, "CompatibilityMode", CompatibilityMode);
                CimReflectionHelpers.SetProp(symbolType, result, "CountryISO", CountryISO);
                CimReflectionHelpers.SetProp(symbolType, result, "Depth3D", Depth3D);
                CimReflectionHelpers.SetProp(symbolType, result, "DrawGlyphsAsGeometry", DrawGlyphsAsGeometry);
                CimReflectionHelpers.SetProp(symbolType, result, "DrawSoftHyphen", DrawSoftHyphen);
                CimReflectionHelpers.SetProp(symbolType, result, "ExtrapolateBaselines", ExtrapolateBaselines);
                CimReflectionHelpers.SetProp(symbolType, result, "FlipAngle", FlipAngle);
                CimReflectionHelpers.SetEnum(symbolType, result, "FontEffects", FontEffects);
                CimReflectionHelpers.SetEnum(symbolType, result, "FontEncoding", FontEncoding);
                CimReflectionHelpers.SetProp(symbolType, result, "FontFamilyName", FontFamilyName);
                CimReflectionHelpers.SetProp(symbolType, result, "FontStyleName", FontStyleName);
                CimReflectionHelpers.SetEnum(symbolType, result, "FontType", FontType);
                CimReflectionHelpers.SetProp(symbolType, result, "GlyphRotation", GlyphRotation);
                CimReflectionHelpers.SetProp(symbolType, result, "Height", Height);
                CimReflectionHelpers.SetEnum(symbolType, result, "Hinting", Hinting);
                CimReflectionHelpers.SetEnum(symbolType, result, "HorizontalAlignment", HorizontalAlignment);
                CimReflectionHelpers.SetProp(symbolType, result, "IndentAfter", IndentAfter);
                CimReflectionHelpers.SetProp(symbolType, result, "IndentBefore", IndentBefore);
                CimReflectionHelpers.SetProp(symbolType, result, "IndentFirstLine", IndentFirstLine);
                CimReflectionHelpers.SetProp(symbolType, result, "Kerning", Kerning);
                CimReflectionHelpers.SetProp(symbolType, result, "LanguageISO", LanguageISO);
                CimReflectionHelpers.SetProp(symbolType, result, "LetterSpacing", LetterSpacing);
                CimReflectionHelpers.SetProp(symbolType, result, "LetterWidth", LetterWidth);
                CimReflectionHelpers.SetProp(symbolType, result, "Ligatures", Ligatures);
                CimReflectionHelpers.SetProp(symbolType, result, "LineGap", LineGap);
                CimReflectionHelpers.SetEnum(symbolType, result, "LineGapType", LineGapType);
                CimReflectionHelpers.SetProp(symbolType, result, "OffsetX", OffsetX);
                CimReflectionHelpers.SetProp(symbolType, result, "OffsetY", OffsetY);
                CimReflectionHelpers.SetProp(symbolType, result, "OffsetZ", OffsetZ);
                CimReflectionHelpers.SetProp(symbolType, result, "Overprint", Overprint);
                CimReflectionHelpers.SetProp(symbolType, result, "ShadowColor", ShadowColor?.ToArray());
                CimReflectionHelpers.SetProp(symbolType, result, "ShadowOffsetX", ShadowOffsetX);
                CimReflectionHelpers.SetProp(symbolType, result, "ShadowOffsetY", ShadowOffsetY);
                CimReflectionHelpers.SetProp(symbolType, result, "SmallCaps", SmallCaps);
                CimReflectionHelpers.SetProp(symbolType, result, "Strikethrough", Strikethrough);
                CimReflectionHelpers.SetRecordProp(symbolType, result, "Symbol", Symbol);
                CimReflectionHelpers.SetEnum(symbolType, result, "TextCase", TextCase);
                CimReflectionHelpers.SetEnum(symbolType, result, "TextDirection", TextDirection);
                CimReflectionHelpers.SetProp(symbolType, result, "Underline", Underline);
                CimReflectionHelpers.SetEnum(symbolType, result, "VerticalAlignment", VerticalAlignment);
                CimReflectionHelpers.SetEnum(symbolType, result, "VerticalGlyphOrientation", VerticalGlyphOrientation);
                CimReflectionHelpers.SetProp(symbolType, result, "WordSpacing", WordSpacing);

                break;
        }

        return ApplyId(result)!;
    }
}

/// <summary>
///     Protobuf serialization record for CIMPrimitiveOverride.
/// </summary>
[ProtoContract(Name = "CIMPrimitiveOverride")]
public record CIMPrimitiveOverrideSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public CIMPrimitiveOverrideSerializationRecord()
    {
    }

    /// <summary>
    ///     The Arcade expression for this override.
    /// </summary>
    [ProtoMember(1)]
    public string? Expression { get; init; }

    /// <summary>
    ///     The primitive name this override applies to.
    /// </summary>
    [ProtoMember(2)]
    public string? PrimitiveName { get; init; }

    /// <summary>
    ///     The name of the property in the primitive this override applies to.
    /// </summary>
    [ProtoMember(3)]
    public string? PropertyName { get; init; }

    /// <summary>
    ///     Contains the Arcade expression info for this override.
    /// </summary>
    [ProtoMember(4)]
    public CIMExpressionInfoSerializationRecord? ValueExpressionInfo { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMPrimitiveOverride.
    /// </summary>
    public override IProtobufSerializable? FromSerializationRecord()
    {
        return ApplyId(new CIMPrimitiveOverride(Expression,
            PrimitiveName,
            PropertyName,
            ValueExpressionInfo?.FromSerializationRecord() as CIMExpressionInfo));
    }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }
}
[ProtoContract(Name = "CIMPrimitiveOverrideCollection")]
internal record
    CIMPrimitiveOverrideCollectionSerializationRecord : MapComponentCollectionSerializationRecord<CIMPrimitiveOverrideSerializationRecord>
{
    public CIMPrimitiveOverrideCollectionSerializationRecord()
    {
    }

    public CIMPrimitiveOverrideCollectionSerializationRecord(CIMPrimitiveOverrideSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override CIMPrimitiveOverrideSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for CIMExpressionInfo.
/// </summary>
[ProtoContract(Name = "CIMExpressionInfo")]
public record CIMExpressionInfoSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public CIMExpressionInfoSerializationRecord()
    {
    }

    /// <summary>
    ///     The human readable text that describes the expression.
    /// </summary>
    [ProtoMember(1)]
    public string? Title { get; init; }

    /// <summary>
    ///     An Arcade expression.
    /// </summary>
    [ProtoMember(2)]
    public string? Expression { get; init; }

    /// <summary>
    ///     The name of the expression.
    /// </summary>
    [ProtoMember(3)]
    public string? Name { get; init; }

    /// <summary>
    ///     The return type of the expression.
    /// </summary>
    [ProtoMember(4)]
    public string? ReturnType { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMExpressionInfo.
    /// </summary>
    public override IProtobufSerializable? FromSerializationRecord()
    {
        // The record stores ReturnType as its wire string, so parse it back to the enum.
        CIMExpressionReturnType? returnType = ReturnType.TryFromWireValue(out CIMExpressionReturnType parsed)
            ? parsed
            : null;

        return ApplyId(new CIMExpressionInfo(Expression ?? string.Empty, Name, returnType, Title));
    }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }
}
[ProtoContract(Name = "CIMExpressionInfoCollection")]
internal record
    CIMExpressionInfoCollectionSerializationRecord : MapComponentCollectionSerializationRecord<CIMExpressionInfoSerializationRecord>
{
    public CIMExpressionInfoCollectionSerializationRecord()
    {
    }

    public CIMExpressionInfoCollectionSerializationRecord(CIMExpressionInfoSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override CIMExpressionInfoSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>
///     Protobuf serialization record for CIMScaleDependentSizeVariation.
/// </summary>
[ProtoContract(Name = "CIMScaleDependentSizeVariation")]
public record CIMScaleDependentSizeVariationSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>
    ///     Default constructor for protobuf deserialization.
    /// </summary>
    public CIMScaleDependentSizeVariationSerializationRecord()
    {
    }

    /// <summary>
    ///     The scale the size is associated with.
    /// </summary>
    [ProtoMember(1)]
    public double? Scale { get; init; }

    /// <summary>
    ///     The size for the associated scale.
    /// </summary>
    [ProtoMember(2)]
    public double? Size { get; init; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMScaleDependentSizeVariation.
    /// </summary>
    public override IProtobufSerializable? FromSerializationRecord()
    {
        return ApplyId(new CIMScaleDependentSizeVariation(Scale, Size));
    }
}

/// <summary>
///     Shared reflection helpers used by the CIM serialization records to reconstruct
///     live types from flattened, discriminated records.
///     All setters are null- and existence-guarded so that reconstructing a specific
///     concrete leaf from a flattened union record silently ignores properties that
///     do not apply to that leaf. This keeps every family's reconstruction compact while
///     still setting every property that the leaf actually exposes.
/// </summary>
internal static class CimReflectionHelpers
{
    /// <summary>
    ///     Sets a scalar property by name if the value is non-null, the property exists and is writable.
    ///     Falls back to <see cref="Convert.ChangeType(object, System.Type)" /> for compatible numeric mismatches.
    /// </summary>
    internal static void SetProp(Type ownerType, object? target, string name, object? value)
    {
        if (value is null || target is null)
        {
            return;
        }

        PropertyInfo? prop = ownerType.GetProperty(name);

        if (prop is null || !prop.CanWrite)
        {
            return;
        }

        if (prop.PropertyType.IsInstanceOfType(value))
        {
            prop.SetValue(target, value);

            return;
        }

        Type underlying = Nullable.GetUnderlyingType(prop.PropertyType) ?? prop.PropertyType;

        try
        {
            object converted = Convert.ChangeType(value, underlying);
            prop.SetValue(target, converted);
        }
        catch
        {
            // Incompatible value type; skip rather than fail the whole reconstruction.
        }
    }

    /// <summary>
    ///     Parses a string into the enum type of the named property and sets it.
    ///     Works for both Core and Pro enums because the enum type is discovered from the live property.
    /// </summary>
    internal static void SetEnum(Type ownerType, object? target, string name, string? value)
    {
        if (string.IsNullOrEmpty(value) || target is null)
        {
            return;
        }

        PropertyInfo? prop = ownerType.GetProperty(name);

        if (prop is null || !prop.CanWrite)
        {
            return;
        }

        Type enumType = Nullable.GetUnderlyingType(prop.PropertyType) ?? prop.PropertyType;

        if (!enumType.IsEnum)
        {
            return;
        }

        if (value.TryFromWireValue(enumType, out object? parsed))
        {
            prop.SetValue(target, parsed);
        }
    }

    /// <summary>
    ///     Rebuilds the nested CIMColor array a <c>colors: CIMColor[]</c> property holds from the flat
    ///     <c>repeated double</c> field the protobuf schema carries. A protobuf field cannot nest repeated
    ///     values, so the structure exists only on the C# side; without this the property is left unset because
    ///     a flat <c>double[]</c> is not assignable to <c>IReadOnlyList&lt;IReadOnlyList&lt;double&gt;&gt;</c>. 
    /// </summary>
    internal static IReadOnlyList<IReadOnlyList<double>>? ChunkColors(double[]? flatColors)
    {
        if (flatColors is null)
        {
            return null;
        }

        // CIMColor is a four-component tuple: [red, green, blue, alpha].
        const int colorComponentCount = 4;
        List<IReadOnlyList<double>> colors = [];

        for (int i = 0; i + colorComponentCount <= flatColors.Length; i += colorComponentCount)
        {
            colors.Add(flatColors[i..(i + colorComponentCount)]);
        }

        return colors;
    }

    /// <summary>
    ///     Reconstructs a nested serializable record and assigns it to the named property
    ///     when the reconstructed live object is assignable to that property's type.
    /// </summary>
    internal static void SetRecordProp(Type ownerType, object? target, string name,
        MapComponentSerializationRecord? record)
    {
        if (record is null || target is null)
        {
            return;
        }

        PropertyInfo? prop = ownerType.GetProperty(name);

        if (prop is null || !prop.CanWrite)
        {
            return;
        }

        IProtobufSerializable? live = record.FromSerializationRecord();

        if (live is not null && prop.PropertyType.IsInstanceOfType(live))
        {
            prop.SetValue(target, live);
        }
    }

    /// <summary>
    ///     Reconstructs each item in a record collection and assigns a strongly-typed list
    ///     (matching the live property's element type) to the named property.
    /// </summary>
    internal static void SetRecordList(Type ownerType, object? target, string name,
        IEnumerable? records)
    {
        if (records is null || target is null)
        {
            return;
        }

        PropertyInfo? prop = ownerType.GetProperty(name);

        if (prop is null || !prop.CanWrite)
        {
            return;
        }

        Type? itemType = prop.PropertyType.IsArray
            ? prop.PropertyType.GetElementType()
            : prop.PropertyType.GetGenericArguments().FirstOrDefault();

        if (itemType is null)
        {
            return;
        }

        Type listType = typeof(List<>).MakeGenericType(itemType);
        var list = (IList)Activator.CreateInstance(listType)!;

        foreach (object? item in records)
        {
            if (item is MapComponentSerializationRecord record)
            {
                IProtobufSerializable? live = record.FromSerializationRecord();

                if (live is not null && itemType.IsInstanceOfType(live))
                {
                    list.Add(live);
                }
            }
        }

        if (prop.PropertyType.IsArray)
        {
            var array = Array.CreateInstance(itemType, list.Count);
            list.CopyTo(array, 0);
            prop.SetValue(target, array);
        }
        else
        {
            try
            {
                prop.SetValue(target, list);
            }
            catch
            {
                // Live property expects an incompatible collection shape; skip.
            }
        }
    }
}

/// <summary>
///     Flattened, discriminated serialization record for the CIMGeometricEffectBase family.
///     Holds the union of all geometric-effect leaf properties plus a discriminator.
/// </summary>
[ProtoContract(Name = "CIMGeometricEffectBase")]
public record CIMGeometricEffectBaseSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMGeometricEffectBaseSerializationRecord()
    {
    }

    /// <summary>Discriminator identifying the concrete geometric effect type.</summary>
    [ProtoMember(1)]
    public CIMGeometricEffectBaseType Type { get; set; }

    /// <summary>
    ///     Set for the orphan CIMGeometricEffectControlMeasureLine, which implements ICIMGeometricEffect
    ///     but has no value in <see cref="CIMGeometricEffectBaseType" />. When true, <see cref="Type" /> is ignored.
    /// </summary>
    [ProtoMember(2)]
    public bool IsControlMeasureLine { get; set; }

    /// <summary>The primitive name (base property).</summary>
    [ProtoMember(3)]
    public string? PrimitiveName { get; set; }

    /// <summary>CIMGeometricEffectControlMeasureLine.Rule.</summary>
    [ProtoMember(4)]
    public string? Rule { get; set; }

    /// <summary>The angle tolerance, in degrees, used when generating the effect geometry.</summary>
    [ProtoMember(5)]
    public double? AngleTolerance { get; set; }

    /// <summary>The arrow style produced by the arrow geometric effect.</summary>
    [ProtoMember(6)]
    public string? GeometricEffectArrowType { get; set; }

    /// <summary>The width of the effect geometry.</summary>
    [ProtoMember(7)]
    public double? Width { get; set; }

    /// <summary>The size of the effect geometry.</summary>
    [ProtoMember(8)]
    public double? Size { get; set; }

    /// <summary>The distance from the start of the line at which the cut begins.</summary>
    [ProtoMember(9)]
    public double? BeginCut { get; set; }

    /// <summary>The distance from the end of the line at which the cut ends.</summary>
    [ProtoMember(10)]
    public double? EndCut { get; set; }

    /// <summary>Whether the effect result is inverted.</summary>
    [ProtoMember(11)]
    public bool? Invert { get; set; }

    /// <summary>The length of the cut taken from the middle of the line.</summary>
    [ProtoMember(12)]
    public double? MiddleCut { get; set; }

    /// <summary>How the effect is applied at control point endings.</summary>
    [ProtoMember(13)]
    public string? ControlPointEnding { get; set; }

    /// <summary>The custom offset applied at the ending of the effect.</summary>
    [ProtoMember(14)]
    public double? CustomEndingOffset { get; set; }

    /// <summary>The dash pattern template, expressed as an array of dash and gap lengths.</summary>
    [ProtoMember(15)]
    public double[]? DashTemplate { get; set; }

    /// <summary>How the dash pattern is applied at the ends of the line.</summary>
    [ProtoMember(16)]
    public string? LineDashEnding { get; set; }

    /// <summary>The offset applied along the line before the effect begins.</summary>
    [ProtoMember(17)]
    public double? OffsetAlongLine { get; set; }

    /// <summary>The method used to generate the effect geometry.</summary>
    [ProtoMember(18)]
    public string? Method { get; set; }

    /// <summary>The option controlling how the effect is generated.</summary>
    [ProtoMember(19)]
    public string? Option { get; set; }

    /// <summary>The deflection angle applied by the effect.</summary>
    [ProtoMember(20)]
    public double? Deflection { get; set; }

    /// <summary>The length used by the effect.</summary>
    [ProtoMember(21)]
    public double? Length { get; set; }

    /// <summary>The origin reference used by the effect.</summary>
    [ProtoMember(22)]
    public string? Origin { get; set; }

    /// <summary>The angle, in degrees, applied by the effect.</summary>
    [ProtoMember(23)]
    public double? Angle { get; set; }

    /// <summary>The position along the geometry at which the effect is applied.</summary>
    [ProtoMember(24)]
    public double? Position { get; set; }

    /// <summary>The style used by the effect.</summary>
    [ProtoMember(25)]
    public string? Style { get; set; }

    /// <summary>The horizontal offset applied by the effect.</summary>
    [ProtoMember(26)]
    public double? OffsetX { get; set; }

    /// <summary>The vertical offset applied by the effect.</summary>
    [ProtoMember(27)]
    public double? OffsetY { get; set; }

    /// <summary>The offset distance applied by the effect.</summary>
    [ProtoMember(28)]
    public double? Offset { get; set; }

    /// <summary>The spacing between repeated instances of the effect.</summary>
    [ProtoMember(29)]
    public double? Spacing { get; set; }

    /// <summary>The number of edges produced by the effect.</summary>
    [ProtoMember(30)]
    public double? Edges { get; set; }

    /// <summary>The radius used by the effect.</summary>
    [ProtoMember(31)]
    public double? Radius { get; set; }

    /// <summary>Whether the effect is applied in reverse.</summary>
    [ProtoMember(32)]
    public bool? Reverse { get; set; }

    /// <summary>The scale factor applied along the X axis.</summary>
    [ProtoMember(33)]
    public double? XScaleFactor { get; set; }

    /// <summary>The scale factor applied along the Y axis.</summary>
    [ProtoMember(34)]
    public double? YScaleFactor { get; set; }

    /// <summary>Whether the effect suppresses segments shorter than a threshold.</summary>
    [ProtoMember(35)]
    public bool? Suppress { get; set; }

    /// <summary>The starting width used by the tapered effect.</summary>
    [ProtoMember(36)]
    public double? FromWidth { get; set; }

    /// <summary>The ending width used by the tapered effect.</summary>
    [ProtoMember(37)]
    public double? ToWidth { get; set; }

    /// <summary>The amplitude of the wave effect.</summary>
    [ProtoMember(38)]
    public double? Amplitude { get; set; }

    /// <summary>The period of the wave effect.</summary>
    [ProtoMember(39)]
    public double? Period { get; set; }

    /// <summary>The random seed used by the effect.</summary>
    [ProtoMember(40)]
    public double? Seed { get; set; }

    /// <summary>The waveform used by the wave effect.</summary>
    [ProtoMember(41)]
    public string? Waveform { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMGeometricEffect subtype.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        // A control measure line arrives with its own flag rather than its own Type value.
        CIMGeometricEffectBaseType effectType = IsControlMeasureLine
            ? CIMGeometricEffectBaseType.CIMGeometricEffectControlMeasureLine
            : Type;

        object result = effectType switch
        {
            CIMGeometricEffectBaseType.CIMGeometricEffectEnclosingPolygon => new CIMGeometricEffectEnclosingPolygon(),
            CIMGeometricEffectBaseType.CIMGeometricEffectArrow => new CIMGeometricEffectArrow(),
            CIMGeometricEffectBaseType.CIMGeometricEffectReverse => new CIMGeometricEffectReverse(),
            CIMGeometricEffectBaseType.CIMGeometricEffectTaperedPolygon => new CIMGeometricEffectTaperedPolygon(),
            CIMGeometricEffectBaseType.CIMGeometricEffectBuffer => new CIMGeometricEffectBuffer(),
            CIMGeometricEffectBaseType.CIMGeometricEffectAddControlPoints => new CIMGeometricEffectAddControlPoints(),
            CIMGeometricEffectBaseType.CIMGeometricEffectRadial => new CIMGeometricEffectRadial(),
            CIMGeometricEffectBaseType.CIMGeometricEffectCut => new CIMGeometricEffectCut(),
            CIMGeometricEffectBaseType.CIMGeometricEffectDashes => new CIMGeometricEffectDashes(),
            CIMGeometricEffectBaseType.CIMGeometricEffectMove => new CIMGeometricEffectMove(),
            CIMGeometricEffectBaseType.CIMGeometricEffectWave => new CIMGeometricEffectWave(),
            CIMGeometricEffectBaseType.CIMGeometricEffectSuppress => new CIMGeometricEffectSuppress(),
            CIMGeometricEffectBaseType.CIMGeometricEffectOffsetTangent => new CIMGeometricEffectOffsetTangent(),
            CIMGeometricEffectBaseType.CIMGeometricEffectLocalizerFeather => new CIMGeometricEffectLocalizerFeather(),
            CIMGeometricEffectBaseType.CIMGeometricEffectOffsetHatch => new CIMGeometricEffectOffsetHatch(),
            CIMGeometricEffectBaseType.CIMGeometricEffectScale => new CIMGeometricEffectScale(),
            CIMGeometricEffectBaseType.CIMGeometricEffectOffset => new CIMGeometricEffectOffset(),
            CIMGeometricEffectBaseType.CIMGeometricEffectJog => new CIMGeometricEffectJog(),
            CIMGeometricEffectBaseType.CIMGeometricEffectExtension => new CIMGeometricEffectExtension(),
            CIMGeometricEffectBaseType.CIMGeometricEffectDonut => new CIMGeometricEffectDonut(),
            CIMGeometricEffectBaseType.CIMGeometricEffectRotate => new CIMGeometricEffectRotate(),
            CIMGeometricEffectBaseType.CIMGeometricEffectRegularPolygon => new CIMGeometricEffectRegularPolygon(),
            CIMGeometricEffectBaseType.CIMGeometricEffectControlMeasureLine
                => new CIMGeometricEffectControlMeasureLine(),
            _ => throw new ArgumentOutOfRangeException(nameof(Type), Type, null)
        };

        CimReflectionHelpers.SetProp(result.GetType(), result, "PrimitiveName", PrimitiveName);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "Rule", Rule);
        CimReflectionHelpers.SetProp(result.GetType(), result, "AngleTolerance", AngleTolerance);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "GeometricEffectArrowType", GeometricEffectArrowType);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Width", Width);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Size", Size);
        CimReflectionHelpers.SetProp(result.GetType(), result, "BeginCut", BeginCut);
        CimReflectionHelpers.SetProp(result.GetType(), result, "EndCut", EndCut);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Invert", Invert);
        CimReflectionHelpers.SetProp(result.GetType(), result, "MiddleCut", MiddleCut);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "ControlPointEnding", ControlPointEnding);
        CimReflectionHelpers.SetProp(result.GetType(), result, "CustomEndingOffset", CustomEndingOffset);
        CimReflectionHelpers.SetProp(result.GetType(), result, "DashTemplate", DashTemplate);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "LineDashEnding", LineDashEnding);
        CimReflectionHelpers.SetProp(result.GetType(), result, "OffsetAlongLine", OffsetAlongLine);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "Method", Method);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "Option", Option);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Deflection", Deflection);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Length", Length);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "Origin", Origin);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Angle", Angle);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Position", Position);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "Style", Style);
        CimReflectionHelpers.SetProp(result.GetType(), result, "OffsetX", OffsetX);
        CimReflectionHelpers.SetProp(result.GetType(), result, "OffsetY", OffsetY);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Offset", Offset);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Spacing", Spacing);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Edges", Edges);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Radius", Radius);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Reverse", Reverse);
        CimReflectionHelpers.SetProp(result.GetType(), result, "XScaleFactor", XScaleFactor);
        CimReflectionHelpers.SetProp(result.GetType(), result, "YScaleFactor", YScaleFactor);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Suppress", Suppress);
        CimReflectionHelpers.SetProp(result.GetType(), result, "FromWidth", FromWidth);
        CimReflectionHelpers.SetProp(result.GetType(), result, "ToWidth", ToWidth);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Amplitude", Amplitude);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Period", Period);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Seed", Seed);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "Waveform", Waveform);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>
///     Flattened, discriminated serialization record for the CIMSymbolAnimationBase family.
/// </summary>
[ProtoContract(Name = "CIMSymbolAnimationBase")]
public record CIMSymbolAnimationBaseSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMSymbolAnimationBaseSerializationRecord()
    {
    }

    /// <summary>Discriminator identifying the concrete symbol animation type.</summary>
    [ProtoMember(1)]
    public CIMSymbolAnimationBaseType Type { get; set; }

    /// <summary>The animated symbol properties that control how the animation plays.</summary>
    [ProtoMember(2)]
    public CIMAnimatedSymbolPropertiesSerializationRecord? AnimatedSymbolProperties { get; set; }

    /// <summary>The target color that the animation transitions to.</summary>
    [ProtoMember(3)]
    public MapColorSerializationRecord? ToColor { get; set; }

    /// <summary>The horizontal offset applied by the animation.</summary>
    [ProtoMember(4)]
    public double? OffsetX { get; set; }

    /// <summary>The vertical offset applied by the animation.</summary>
    [ProtoMember(5)]
    public double? OffsetY { get; set; }

    /// <summary>Whether the rotation animation rotates clockwise.</summary>
    [ProtoMember(6)]
    public bool? RotateClockwise { get; set; }

    /// <summary>The target rotation, in degrees, that the animation transitions to.</summary>
    [ProtoMember(7)]
    public double? ToRotation { get; set; }

    /// <summary>The scale factor applied by the animation.</summary>
    [ProtoMember(8)]
    public double? ScaleFactor { get; set; }

    /// <summary>The target size that the animation transitions to.</summary>
    [ProtoMember(9)]
    public double? ToSize { get; set; }

    /// <summary>The target transparency that the animation transitions to.</summary>
    [ProtoMember(10)]
    public double? ToTransparency { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMSymbolAnimationBase subtype.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = Type switch
        {
            CIMSymbolAnimationBaseType.CIMSymbolAnimationColor => new CIMSymbolAnimationColor(),
            CIMSymbolAnimationBaseType.CIMSymbolAnimationOffset => new CIMSymbolAnimationOffset(),
            CIMSymbolAnimationBaseType.CIMSymbolAnimationRotation => new CIMSymbolAnimationRotation(),
            CIMSymbolAnimationBaseType.CIMSymbolAnimationScale => new CIMSymbolAnimationScale(),
            CIMSymbolAnimationBaseType.CIMSymbolAnimationSize => new CIMSymbolAnimationSize(),
            CIMSymbolAnimationBaseType.CIMSymbolAnimationTransparency => new CIMSymbolAnimationTransparency(),
            _ => throw new ArgumentOutOfRangeException(nameof(Type), Type, null)
        };

        CimReflectionHelpers.SetRecordProp(result.GetType(), result, "AnimatedSymbolProperties", AnimatedSymbolProperties);
        CimReflectionHelpers.SetRecordProp(result.GetType(), result, "ToColor", ToColor);
        CimReflectionHelpers.SetProp(result.GetType(), result, "OffsetX", OffsetX);
        CimReflectionHelpers.SetProp(result.GetType(), result, "OffsetY", OffsetY);
        CimReflectionHelpers.SetProp(result.GetType(), result, "RotateClockwise", RotateClockwise);
        CimReflectionHelpers.SetProp(result.GetType(), result, "ToRotation", ToRotation);
        CimReflectionHelpers.SetProp(result.GetType(), result, "ScaleFactor", ScaleFactor);
        CimReflectionHelpers.SetProp(result.GetType(), result, "ToSize", ToSize);
        CimReflectionHelpers.SetProp(result.GetType(), result, "ToTransparency", ToTransparency);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>
///     Flattened, discriminated serialization record for the CIMCalloutBase family.
/// </summary>
[ProtoContract(Name = "CIMCalloutBase")]
public record CIMCalloutBaseSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMCalloutBaseSerializationRecord()
    {
    }

    /// <summary>Discriminator identifying the concrete callout type.</summary>
    [ProtoMember(1)]
    public CIMCalloutBaseType Type { get; set; }

    /// <summary>The gap between the callout and the symbol it is associated with.</summary>
    [ProtoMember(2)]
    public double? Gap { get; set; }

    /// <summary>The symbol used to draw the leader line of the callout.</summary>
    [ProtoMember(3)]
    public CIMSymbolBaseSerializationRecord? LeaderLineSymbol { get; set; }

    /// <summary>The offset of the leader line from the callout.</summary>
    [ProtoMember(4)]
    public double? LeaderOffset { get; set; }

    /// <summary>The tolerance used when generating the leader line.</summary>
    [ProtoMember(5)]
    public double? LeaderTolerance { get; set; }

    /// <summary>The line style used to draw the callout leader.</summary>
    [ProtoMember(6)]
    public string? LineStyle { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMCalloutBase subtype.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = Type switch
        {
            CIMCalloutBaseType.CIMLineCallout => new CIMLineCallout(),
            _ => throw new ArgumentOutOfRangeException(nameof(Type), Type, null)
        };

        CimReflectionHelpers.SetProp(result.GetType(), result, "Gap", Gap);
        CimReflectionHelpers.SetRecordProp(result.GetType(), result, "LeaderLineSymbol", LeaderLineSymbol);
        CimReflectionHelpers.SetProp(result.GetType(), result, "LeaderOffset", LeaderOffset);
        CimReflectionHelpers.SetProp(result.GetType(), result, "LeaderTolerance", LeaderTolerance);
        CimReflectionHelpers.SetEnum(result.GetType(), result, "LineStyle", LineStyle);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>
///     Flattened, discriminated serialization record for the CIMColorRampBase family.
///     CIMMultipartColorRamp recurses via <see cref="ColorRamps" />.
/// </summary>
[ProtoContract(Name = "CIMColorRampBase")]
public record CIMColorRampBaseSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMColorRampBaseSerializationRecord()
    {
    }

    /// <summary>Discriminator identifying the concrete color ramp type.</summary>
    [ProtoMember(1)]
    public CIMColorRampBaseType Type { get; set; }

    /// <summary>The starting color of the color ramp.</summary>
    [ProtoMember(2)]
    public double[]? FromColor { get; set; }

    /// <summary>The ending color of the color ramp.</summary>
    [ProtoMember(3)]
    public double[]? ToColor { get; set; }

    /// <summary>The set of colors that make up the color ramp.</summary>
    [ProtoMember(4)]
    public double[]? Colors { get; set; }

    /// <summary>The child color ramps that make up a multipart color ramp.</summary>
    [ProtoMember(5)]
    public IReadOnlyList<CIMColorRampBaseSerializationRecord>? ColorRamps { get; set; }

    /// <summary>The relative weights applied to each child color ramp.</summary>
    [ProtoMember(6)]
    public double[]? Weights { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMColorRampBase subtype.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = Type switch
        {
            CIMColorRampBaseType.CIMFixedColorRamp => new CIMFixedColorRamp(),
            CIMColorRampBaseType.CIMLinearContinuousColorRamp => new CIMLinearContinuousColorRamp(),
            CIMColorRampBaseType.CIMMultipartColorRamp => new CIMMultipartColorRamp(),
            _ => throw new ArgumentOutOfRangeException(nameof(Type), Type, null)
        };

        CimReflectionHelpers.SetProp(result.GetType(), result, "FromColor", FromColor);
        CimReflectionHelpers.SetProp(result.GetType(), result, "ToColor", ToColor);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Colors", CimReflectionHelpers.ChunkColors(Colors));
        CimReflectionHelpers.SetRecordList(result.GetType(), result, "ColorRamps", ColorRamps);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Weights", Weights);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>
///     Flattened, discriminated serialization record for the CIMMarkerPlacementBase family.
/// </summary>
[ProtoContract(Name = "CIMMarkerPlacementBase")]
public record CIMMarkerPlacementBaseSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMMarkerPlacementBaseSerializationRecord()
    {
    }

    /// <summary>Discriminator identifying the concrete marker placement type.</summary>
    [ProtoMember(1)]
    public CIMMarkerPlacementBaseType Type { get; set; }

    /// <summary>The primitive name (base property).</summary>
    [ProtoMember(2)]
    public string? PrimitiveName { get; set; }

    /// <summary>Whether markers are rotated to align with the line.</summary>
    [ProtoMember(3)]
    public bool? AngleToLine { get; set; }

    /// <summary>The offset of the marker from the geometry.</summary>
    [ProtoMember(4)]
    public double? Offset { get; set; }

    /// <summary>How markers are placed at control points.</summary>
    [ProtoMember(5)]
    public string? ControlPointPlacement { get; set; }

    /// <summary>The custom offset applied at the ending of the placement.</summary>
    [ProtoMember(6)]
    public double? CustomEndingOffset { get; set; }

    /// <summary>How markers are placed at the endings of the line.</summary>
    [ProtoMember(7)]
    public string? Endings { get; set; }

    /// <summary>The offset applied along the line before placement begins.</summary>
    [ProtoMember(8)]
    public double? OffsetAlongLine { get; set; }

    /// <summary>The placement pattern template, expressed as an array of marker and gap lengths.</summary>
    [ProtoMember(9)]
    public double[]? PlacementTemplate { get; set; }

    /// <summary>Whether markers are placed per part of a multipart geometry.</summary>
    [ProtoMember(10)]
    public bool? PlacePerPart { get; set; }

    /// <summary>The reference point the placement is relative to.</summary>
    [ProtoMember(11)]
    public string? RelativeTo { get; set; }

    /// <summary>The offset of the first marker from the start point.</summary>
    [ProtoMember(12)]
    public double? StartPointOffset { get; set; }

    /// <summary>How markers are placed at the extremities of the line.</summary>
    [ProtoMember(13)]
    public string? ExtremityPlacement { get; set; }

    /// <summary>The interval between placed markers.</summary>
    [ProtoMember(14)]
    public double? Interval { get; set; }

    /// <summary>Whether markers are placed at the extremities of the line.</summary>
    [ProtoMember(15)]
    public bool? PlaceAtExtremities { get; set; }

    /// <summary>The rate at which markers are skipped during placement.</summary>
    [ProtoMember(16)]
    public double? SkipMarkerRate { get; set; }

    /// <summary>Whether markers are placed on control points.</summary>
    [ProtoMember(17)]
    public bool? PlaceOnControlPoints { get; set; }

    /// <summary>Whether markers are placed on end points.</summary>
    [ProtoMember(18)]
    public bool? PlaceOnEndPoints { get; set; }

    /// <summary>Whether markers are placed on regular vertices.</summary>
    [ProtoMember(19)]
    public bool? PlaceOnRegularVertices { get; set; }

    /// <summary>The start position of the placement range along the line.</summary>
    [ProtoMember(20)]
    public double? BeginPosition { get; set; }

    /// <summary>The end position of the placement range along the line.</summary>
    [ProtoMember(21)]
    public double? EndPosition { get; set; }

    /// <summary>Whether the first marker is flipped.</summary>
    [ProtoMember(22)]
    public bool? FlipFirst { get; set; }

    /// <summary>The explicit positions at which markers are placed.</summary>
    [ProtoMember(23)]
    public double[]? PositionArray { get; set; }

    /// <summary>The maximum random offset applied to marker positions.</summary>
    [ProtoMember(24)]
    public double? MaxRandomOffset { get; set; }

    /// <summary>The maximum zoom level at which markers are placed.</summary>
    [ProtoMember(25)]
    public double? MaxZoom { get; set; }

    /// <summary>The minimum zoom level at which markers are placed.</summary>
    [ProtoMember(26)]
    public double? MinZoom { get; set; }

    /// <summary>The number of marker sizes used in the placement.</summary>
    [ProtoMember(27)]
    public double? NumberOfSizes { get; set; }

    /// <summary>The random seed used by the placement.</summary>
    [ProtoMember(28)]
    public double? Seed { get; set; }

    /// <summary>The method used to vary marker sizes.</summary>
    [ProtoMember(29)]
    public string? VariationMethod { get; set; }

    /// <summary>The randomization method applied to the placement.</summary>
    [ProtoMember(30)]
    public string? Randomization { get; set; }

    /// <summary>Whether markers are clipped at the geometry boundary.</summary>
    [ProtoMember(31)]
    public bool? ClipAtBoundary { get; set; }

    /// <summary>The method used to generate the placement.</summary>
    [ProtoMember(32)]
    public string? Method { get; set; }

    /// <summary>The horizontal offset applied to the placement.</summary>
    [ProtoMember(33)]
    public double? OffsetX { get; set; }

    /// <summary>The vertical offset applied to the placement.</summary>
    [ProtoMember(34)]
    public double? OffsetY { get; set; }

    /// <summary>How the placement is clipped to the geometry.</summary>
    [ProtoMember(35)]
    public string? Clipping { get; set; }

    /// <summary>The angle of the placement grid, in degrees.</summary>
    [ProtoMember(36)]
    public double? GridAngle { get; set; }

    /// <summary>The type of grid used for the placement.</summary>
    [ProtoMember(37)]
    public string? GridType { get; set; }

    /// <summary>The amount of randomness applied to the placement.</summary>
    [ProtoMember(38)]
    public double? Randomness { get; set; }

    /// <summary>Whether odd rows of the grid are shifted.</summary>
    [ProtoMember(39)]
    public bool? ShiftOddRows { get; set; }

    /// <summary>The horizontal step between grid positions.</summary>
    [ProtoMember(40)]
    public double? StepX { get; set; }

    /// <summary>The vertical step between grid positions.</summary>
    [ProtoMember(41)]
    public double? StepY { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMMarkerPlacementBase subtype.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = Type switch
        {
            CIMMarkerPlacementBaseType.CIMMarkerPlacementOnLine => new CIMMarkerPlacementOnLine(),
            CIMMarkerPlacementBaseType.CIMMarkerPlacementAtExtremities => new CIMMarkerPlacementAtExtremities(),
            CIMMarkerPlacementBaseType.CIMMarkerPlacementAtMeasuredUnits => new CIMMarkerPlacementAtMeasuredUnits(),
            CIMMarkerPlacementBaseType.CIMMarkerPlacementOnVertices => new CIMMarkerPlacementOnVertices(),
            CIMMarkerPlacementBaseType.CIMMarkerPlacementAtRatioPositions => new CIMMarkerPlacementAtRatioPositions(),
            CIMMarkerPlacementBaseType.CIMMarkerPlacementAlongLineSameSize => new CIMMarkerPlacementAlongLineSameSize(),
            CIMMarkerPlacementBaseType.CIMMarkerPlacementAlongLineVariableSize
                => new CIMMarkerPlacementAlongLineVariableSize(),
            CIMMarkerPlacementBaseType.CIMMarkerPlacementAlongLineRandomSize
                => new CIMMarkerPlacementAlongLineRandomSize(),
            CIMMarkerPlacementBaseType.CIMMarkerPlacementPolygonCenter => new CIMMarkerPlacementPolygonCenter(),
            CIMMarkerPlacementBaseType.CIMMarkerPlacementInsidePolygon => new CIMMarkerPlacementInsidePolygon(),
            _ => throw new ArgumentOutOfRangeException(nameof(Type), Type, null)
        };
        Type t = result.GetType();

        CimReflectionHelpers.SetProp(t, result, "PrimitiveName", PrimitiveName);
        CimReflectionHelpers.SetProp(t, result, "AngleToLine", AngleToLine);
        CimReflectionHelpers.SetProp(t, result, "Offset", Offset);
        CimReflectionHelpers.SetEnum(t, result, "ControlPointPlacement", ControlPointPlacement);
        CimReflectionHelpers.SetProp(t, result, "CustomEndingOffset", CustomEndingOffset);
        CimReflectionHelpers.SetEnum(t, result, "Endings", Endings);
        CimReflectionHelpers.SetProp(t, result, "OffsetAlongLine", OffsetAlongLine);
        CimReflectionHelpers.SetProp(t, result, "PlacementTemplate", PlacementTemplate);
        CimReflectionHelpers.SetProp(t, result, "PlacePerPart", PlacePerPart);
        CimReflectionHelpers.SetEnum(t, result, "RelativeTo", RelativeTo);
        CimReflectionHelpers.SetProp(t, result, "StartPointOffset", StartPointOffset);
        CimReflectionHelpers.SetEnum(t, result, "ExtremityPlacement", ExtremityPlacement);
        CimReflectionHelpers.SetProp(t, result, "Interval", Interval);
        CimReflectionHelpers.SetProp(t, result, "PlaceAtExtremities", PlaceAtExtremities);
        CimReflectionHelpers.SetProp(t, result, "SkipMarkerRate", SkipMarkerRate);
        CimReflectionHelpers.SetProp(t, result, "PlaceOnControlPoints", PlaceOnControlPoints);
        CimReflectionHelpers.SetProp(t, result, "PlaceOnEndPoints", PlaceOnEndPoints);
        CimReflectionHelpers.SetProp(t, result, "PlaceOnRegularVertices", PlaceOnRegularVertices);
        CimReflectionHelpers.SetProp(t, result, "BeginPosition", BeginPosition);
        CimReflectionHelpers.SetProp(t, result, "EndPosition", EndPosition);
        CimReflectionHelpers.SetProp(t, result, "FlipFirst", FlipFirst);
        CimReflectionHelpers.SetProp(t, result, "PositionArray", PositionArray);
        CimReflectionHelpers.SetProp(t, result, "MaxRandomOffset", MaxRandomOffset);
        CimReflectionHelpers.SetProp(t, result, "MaxZoom", MaxZoom);
        CimReflectionHelpers.SetProp(t, result, "MinZoom", MinZoom);
        CimReflectionHelpers.SetProp(t, result, "NumberOfSizes", NumberOfSizes);
        CimReflectionHelpers.SetProp(t, result, "Seed", Seed);
        CimReflectionHelpers.SetEnum(t, result, "VariationMethod", VariationMethod);
        CimReflectionHelpers.SetEnum(t, result, "Randomization", Randomization);
        CimReflectionHelpers.SetProp(t, result, "ClipAtBoundary", ClipAtBoundary);
        CimReflectionHelpers.SetEnum(t, result, "Method", Method);
        CimReflectionHelpers.SetProp(t, result, "OffsetX", OffsetX);
        CimReflectionHelpers.SetProp(t, result, "OffsetY", OffsetY);
        CimReflectionHelpers.SetEnum(t, result, "Clipping", Clipping);
        CimReflectionHelpers.SetProp(t, result, "GridAngle", GridAngle);
        CimReflectionHelpers.SetEnum(t, result, "GridType", GridType);
        CimReflectionHelpers.SetProp(t, result, "Randomness", Randomness);
        CimReflectionHelpers.SetProp(t, result, "ShiftOddRows", ShiftOddRows);
        CimReflectionHelpers.SetProp(t, result, "StepX", StepX);
        CimReflectionHelpers.SetProp(t, result, "StepY", StepY);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>
///     Discriminator for the ExternalReferenceGeometry union. No codegen enum exists for this family
///     (mixed Core/Pro members plus a Core positional record), so it is defined and used here only.
/// </summary>
public enum ExternalReferenceGeometryType
{
    /// <summary>ExternalReferencePoint.</summary>
    Point,

    /// <summary>ExternalReferencePolyline (Core).</summary>
    Polyline,

    /// <summary>ExternalReferencePolygon.</summary>
    Polygon,

    /// <summary>ExternalReferenceEnvelope (Core).</summary>
    Envelope
}

/// <summary>
///     Flattened, discriminated serialization record for the IExternalReferenceGeometry union.
/// </summary>
[ProtoContract(Name = "ExternalReferenceGeometryBase")]
public record ExternalReferenceGeometryBaseSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public ExternalReferenceGeometryBaseSerializationRecord()
    {
    }

    /// <summary>Discriminator identifying the concrete external reference geometry type.</summary>
    [ProtoMember(1)]
    public ExternalReferenceGeometryType Type { get; set; }

    /// <summary>The spatial reference of the geometry.</summary>
    [ProtoMember(2)]
    public ExternalReferenceSpatialReferenceSerializationRecord? SpatialReference { get; set; }

    /// <summary>The measure (M) value of the point geometry.</summary>
    [ProtoMember(3)]
    public double? M { get; set; }

    /// <summary>The X coordinate of the point geometry.</summary>
    [ProtoMember(4)]
    public double? X { get; set; }

    /// <summary>The Y coordinate of the point geometry.</summary>
    [ProtoMember(5)]
    public double? Y { get; set; }

    /// <summary>The Z coordinate of the point geometry.</summary>
    [ProtoMember(6)]
    public double? Z { get; set; }

    /// <summary>Whether the geometry contains M (measure) values.</summary>
    [ProtoMember(7)]
    public bool? HasM { get; set; }

    /// <summary>Whether the geometry contains Z (elevation) values.</summary>
    [ProtoMember(8)]
    public bool? HasZ { get; set; }

    /// <summary>The curved path coordinates of the polyline geometry.</summary>
    [ProtoMember(9)]
    public double[]? CurvePath { get; set; }

    /// <summary>The path coordinates of the polyline geometry.</summary>
    [ProtoMember(10)]
    public double[]? Paths { get; set; }

    /// <summary>The curved ring coordinates of the polygon geometry.</summary>
    [ProtoMember(11)]
    public double[]? CurveRings { get; set; }

    /// <summary>The ring coordinates of the polygon geometry.</summary>
    [ProtoMember(12)]
    public double[]? Rings { get; set; }

    /// <summary>The maximum measure (M) value of the envelope geometry.</summary>
    [ProtoMember(13)]
    public double? Mmax { get; set; }

    /// <summary>The minimum measure (M) value of the envelope geometry.</summary>
    [ProtoMember(14)]
    public double? Mmin { get; set; }

    /// <summary>The maximum X coordinate of the envelope geometry.</summary>
    [ProtoMember(15)]
    public double? Xmax { get; set; }

    /// <summary>The minimum X coordinate of the envelope geometry.</summary>
    [ProtoMember(16)]
    public double? Xmin { get; set; }

    /// <summary>The maximum Y coordinate of the envelope geometry.</summary>
    [ProtoMember(17)]
    public double? Ymax { get; set; }

    /// <summary>The minimum Y coordinate of the envelope geometry.</summary>
    [ProtoMember(18)]
    public double? Ymin { get; set; }

    /// <summary>The maximum Z coordinate of the envelope geometry.</summary>
    [ProtoMember(19)]
    public double? Zmax { get; set; }

    /// <summary>The minimum Z coordinate of the envelope geometry.</summary>
    [ProtoMember(20)]
    public double? Zmin { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to the corresponding external reference geometry type.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance, or <see langword="null" /> if the type is unknown.
    /// </returns>
    public override IProtobufSerializable? FromSerializationRecord()
    {
        var spatialReference = SpatialReference?.FromSerializationRecord() as ExternalReferenceSpatialReference;

        switch (Type)
        {
            case ExternalReferenceGeometryType.Point:
            {
                object result = new ExternalReferencePoint();
                Type t = result.GetType();
                CimReflectionHelpers.SetProp(t, result, "M", M);
                CimReflectionHelpers.SetProp(t, result, "SpatialReference", spatialReference);
                CimReflectionHelpers.SetProp(t, result, "X", X);
                CimReflectionHelpers.SetProp(t, result, "Y", Y);
                CimReflectionHelpers.SetProp(t, result, "Z", Z);

                return ApplyId((IProtobufSerializable)result)!;
            }
            case ExternalReferenceGeometryType.Polygon:
            {
                object result = new ExternalReferencePolygon();
                Type t = result.GetType();
                CimReflectionHelpers.SetProp(t, result, "CurveRings", CurveRings);
                CimReflectionHelpers.SetProp(t, result, "HasM", HasM);
                CimReflectionHelpers.SetProp(t, result, "HasZ", HasZ);
                CimReflectionHelpers.SetProp(t, result, "Rings", Rings);
                CimReflectionHelpers.SetProp(t, result, "SpatialReference", spatialReference);

                return ApplyId((IProtobufSerializable)result)!;
            }
            case ExternalReferenceGeometryType.Polyline:
                return new ExternalReferencePolyline(CurvePath, HasM, HasZ, Paths, spatialReference);
            case ExternalReferenceGeometryType.Envelope:
                return new ExternalReferenceEnvelope(Mmax, Mmin, spatialReference, Xmax, Xmin, Ymax, Ymin, Zmax, Zmin);
            default:
                return null;
        }
    }
}

/// <summary>
///     Flattened, discriminated serialization record for the CIMSymbolLayerBase family (strokes, fills, markers).
/// </summary>
[ProtoContract(Name = "CIMSymbolLayerBase")]
public record CIMSymbolLayerBaseSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMSymbolLayerBaseSerializationRecord()
    {
    }

    /// <summary>Discriminator identifying the concrete symbol layer type.</summary>
    [ProtoMember(1)]
    public CIMSymbolLayerBaseType Type { get; set; }

    // Base
    /// <summary>Whether the color of the symbol layer is locked.</summary>
    [ProtoMember(2)]
    public bool? ColorLocked { get; set; }

    /// <summary>The geometric effects applied to the symbol layer.</summary>
    [ProtoMember(3)]
    public IReadOnlyList<CIMGeometricEffectBaseSerializationRecord>? Effects { get; set; }

    /// <summary>Whether the symbol layer is enabled.</summary>
    [ProtoMember(4)]
    public bool? Enable { get; set; }

    /// <summary>The name of the symbol layer.</summary>
    [ProtoMember(5)]
    public string? Name { get; set; }

    /// <summary>Whether the symbol layer overprints in press printing.</summary>
    [ProtoMember(6)]
    public bool? Overprint { get; set; }

    /// <summary>The primitive name of the symbol layer.</summary>
    [ProtoMember(7)]
    public string? PrimitiveName { get; set; }

    // Stroke
    /// <summary>The cap style used at the ends of stroke lines.</summary>
    [ProtoMember(8)]
    public string? CapStyle { get; set; }

    /// <summary>Whether 3D stroke caps are closed.</summary>
    [ProtoMember(9)]
    public bool? CloseCaps3D { get; set; }

    /// <summary>The join style used where stroke line segments meet.</summary>
    [ProtoMember(10)]
    public string? JoinStyle { get; set; }

    /// <summary>The 3D line style of the stroke.</summary>
    [ProtoMember(11)]
    public string? LineStyle3D { get; set; }

    /// <summary>The miter limit used for mitered stroke joins.</summary>
    [ProtoMember(12)]
    public double? MiterLimit { get; set; }

    /// <summary>The width of the stroke.</summary>
    [ProtoMember(13)]
    public double? Width { get; set; }

    // Marker
    /// <summary>The anchor point of the marker geometry.</summary>
    [ProtoMember(14)]
    public ExternalReferenceGeometryBaseSerializationRecord? AnchorPoint { get; set; }

    /// <summary>The anchor point of a vector marker.</summary>
    [ProtoMember(15)]
    public CIMVectorMarkerAnchorPointSerializationRecord? AnchorPointVector { get; set; }

    /// <summary>The anchor point of a picture marker.</summary>
    [ProtoMember(16)]
    public CIMPictureMarkerAnchorPointSerializationRecord? AnchorPointPicture { get; set; }

    /// <summary>The units in which the anchor point is expressed.</summary>
    [ProtoMember(17)]
    public string? AnchorPointUnits { get; set; }

    /// <summary>The rotation of the marker around the X axis, in degrees.</summary>
    [ProtoMember(18)]
    public double? AngleX { get; set; }

    /// <summary>The rotation of the marker around the Y axis, in degrees.</summary>
    [ProtoMember(19)]
    public double? AngleY { get; set; }

    /// <summary>The billboard mode used when rendering the marker in 3D.</summary>
    [ProtoMember(20)]
    public string? BillboardMode3D { get; set; }

    /// <summary>The dominant size axis used when sizing the marker in 3D.</summary>
    [ProtoMember(21)]
    public string? DominantSizeAxis3D { get; set; }

    /// <summary>The placement that controls where markers are drawn.</summary>
    [ProtoMember(22)]
    public CIMMarkerPlacementBaseSerializationRecord? MarkerPlacement { get; set; }

    /// <summary>The horizontal offset of the marker.</summary>
    [ProtoMember(23)]
    public double? OffsetX { get; set; }

    /// <summary>The vertical offset of the marker.</summary>
    [ProtoMember(24)]
    public double? OffsetY { get; set; }

    /// <summary>The Z offset of the marker.</summary>
    [ProtoMember(25)]
    public double? OffsetZ { get; set; }

    /// <summary>Whether the marker is rotated clockwise.</summary>
    [ProtoMember(26)]
    public bool? RotateClockwise { get; set; }

    /// <summary>The rotation of the marker, in degrees.</summary>
    [ProtoMember(27)]
    public double? Rotation { get; set; }

    /// <summary>The size of the marker.</summary>
    [ProtoMember(28)]
    public double? Size { get; set; }

    // Leaf-specific
    /// <summary>The animations applied to the symbol layer.</summary>
    [ProtoMember(29)]
    public IReadOnlyList<CIMSymbolAnimationBaseSerializationRecord>? Animations { get; set; }

    /// <summary>The color of the symbol layer.</summary>
    [ProtoMember(30)]
    public double[]? Color { get; set; }

    /// <summary>Whether the API key is excluded from the symbol layer's requests.</summary>
    [ProtoMember(31)]
    public bool? ExcludeApiKey { get; set; }

    /// <summary>Whether the symbol layer is a basemap reference layer.</summary>
    [ProtoMember(32)]
    public bool? IsBasemapReferenceLayer { get; set; }

    /// <summary>The color ramp used by the symbol layer.</summary>
    [ProtoMember(33)]
    public CIMColorRampBaseSerializationRecord? ColorRamp { get; set; }

    /// <summary>The method used to generate the gradient.</summary>
    [ProtoMember(34)]
    public string? GradientMethod { get; set; }

    /// <summary>The size of the gradient.</summary>
    [ProtoMember(35)]
    public double? GradientSize { get; set; }

    /// <summary>The units in which the gradient size is expressed.</summary>
    [ProtoMember(36)]
    public string? GradientSizeUnits { get; set; }

    /// <summary>The type of gradient applied.</summary>
    [ProtoMember(37)]
    public string? GradientType { get; set; }

    /// <summary>The interval between repeated elements of the symbol layer.</summary>
    [ProtoMember(38)]
    public double? Interval { get; set; }

    /// <summary>The color substitutions applied to the symbol layer.</summary>
    [ProtoMember(39)]
    public IReadOnlyList<CIMColorSubstitutionSerializationRecord>? ColorSubstitutions { get; set; }

    /// <summary>The texture filter applied to the symbol layer.</summary>
    [ProtoMember(40)]
    public string? TextureFilter { get; set; }

    /// <summary>The tint color applied to the symbol layer.</summary>
    [ProtoMember(41)]
    public double[]? TintColor { get; set; }

    /// <summary>The URL of the external resource used by the symbol layer.</summary>
    [ProtoMember(42)]
    public string? Url { get; set; }

    /// <summary>The line symbol used by the symbol layer.</summary>
    [ProtoMember(43)]
    public CIMSymbolBaseSerializationRecord? LineSymbol { get; set; }

    /// <summary>The separation between repeated elements of the symbol layer.</summary>
    [ProtoMember(44)]
    public double? Separation { get; set; }

    /// <summary>The angle, in degrees, applied to the symbol layer.</summary>
    [ProtoMember(45)]
    public double? Angle { get; set; }

    /// <summary>The X scale factor applied to the symbol layer.</summary>
    [ProtoMember(46)]
    public double? ScaleX { get; set; }

    /// <summary>The height of the symbol layer.</summary>
    [ProtoMember(47)]
    public double? Height { get; set; }

    /// <summary>The clipping path applied to the symbol layer.</summary>
    [ProtoMember(48)]
    public CIMClippingPathSerializationRecord? ClippingPath { get; set; }

    /// <summary>The 3D depth of the symbol layer.</summary>
    [ProtoMember(49)]
    public double? Depth3D { get; set; }

    /// <summary>The frame geometry of the symbol layer.</summary>
    [ProtoMember(50)]
    public ExternalReferenceGeometryBaseSerializationRecord? Frame { get; set; }

    /// <summary>The marker graphics that make up the symbol layer.</summary>
    [ProtoMember(51)]
    public IReadOnlyList<CIMMarkerGraphicSerializationRecord>? MarkerGraphics { get; set; }

    /// <summary>Whether the symbol layer respects the frame geometry.</summary>
    [ProtoMember(52)]
    public bool? RespectFrame { get; set; }

    /// <summary>Whether symbols are scaled proportionally.</summary>
    [ProtoMember(53)]
    public bool? ScaleSymbolsProportionally { get; set; }

    /// <summary>Whether the symbol layer is oriented vertically in 3D.</summary>
    [ProtoMember(54)]
    public bool? VerticalOrientation3D { get; set; }

    /// <summary>The animated symbol properties of the symbol layer.</summary>
    [ProtoMember(55)]
    public CIMAnimatedSymbolPropertiesSerializationRecord? AnimatedSymbolProperties { get; set; }

    /// <summary>Whether the backface texture is inverted.</summary>
    [ProtoMember(56)]
    public bool? InvertBackfaceTexture { get; set; }

    /// <summary>The index of the character used by the character marker.</summary>
    [ProtoMember(57)]
    public int? CharacterIndex { get; set; }

    /// <summary>The font family name used by the character marker.</summary>
    [ProtoMember(58)]
    public string? FontFamilyName { get; set; }

    /// <summary>The font style name used by the character marker.</summary>
    [ProtoMember(59)]
    public string? FontStyleName { get; set; }

    /// <summary>The font type used by the character marker.</summary>
    [ProtoMember(60)]
    public string? FontType { get; set; }

    /// <summary>The symbol used by the symbol layer.</summary>
    [ProtoMember(61)]
    public CIMSymbolBaseSerializationRecord? Symbol { get; set; }

    /// <summary>The depth of the symbol layer.</summary>
    [ProtoMember(62)]
    public double? Depth { get; set; }

    /// <summary>Whether the symbol layer is restricted.</summary>
    [ProtoMember(63)]
    public bool? IsRestricted { get; set; }

    /// <summary>The levels of detail defined for the 3D object marker.</summary>
    [ProtoMember(64)]
    public IReadOnlyList<CIMObjectMarker3DLODSerializationRecord>? LODs { get; set; }

    /// <summary>The URI of the 3D model used by the symbol layer.</summary>
    [ProtoMember(65)]
    public string? ModelURI { get; set; }

    /// <summary>The thumbnail image of the symbol layer.</summary>
    [ProtoMember(66)]
    public string? Thumbnail { get; set; }

    /// <summary>Whether the anchor point is used.</summary>
    [ProtoMember(67)]
    public bool? UseAnchorPoint { get; set; }

    /// <summary>The material mode used when rendering the symbol layer.</summary>
    [ProtoMember(68)]
    public string? MaterialMode { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMSymbolLayerBase subtype.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = Type switch
        {
            CIMSymbolLayerBaseType.CIMMaterialSymbolLayer => new CIMMaterialSymbolLayer(),
            CIMSymbolLayerBaseType.CIMSolidStroke => new CIMSolidStroke(),
            CIMSymbolLayerBaseType.CIMHatchFill => new CIMHatchFill(),
            CIMSymbolLayerBaseType.CIMSolidFill => new CIMSolidFill(),
            CIMSymbolLayerBaseType.CIMVectorMarker => new CIMVectorMarker(),
            CIMSymbolLayerBaseType.CIMGradientFill => new CIMGradientFill(),
            CIMSymbolLayerBaseType.CIMPictureMarker => new CIMPictureMarker(),
            CIMSymbolLayerBaseType.CIMPictureFill => new CIMPictureFill(),
            CIMSymbolLayerBaseType.CIMCharacterMarker => new CIMCharacterMarker(),
            CIMSymbolLayerBaseType.CIMGradientStroke => new CIMGradientStroke(),
            CIMSymbolLayerBaseType.CIMPictureStroke => new CIMPictureStroke(),
            CIMSymbolLayerBaseType.CIMObjectMarker3D => new CIMObjectMarker3D(),
            _ => throw new ArgumentOutOfRangeException(nameof(Type), Type, null)
        };
        Type t = result.GetType();

        // Base
        CimReflectionHelpers.SetProp(t, result, "ColorLocked", ColorLocked);
        CimReflectionHelpers.SetRecordList(t, result, "Effects", Effects);
        CimReflectionHelpers.SetProp(t, result, "Enable", Enable);
        CimReflectionHelpers.SetProp(t, result, "Name", Name);
        CimReflectionHelpers.SetProp(t, result, "Overprint", Overprint);
        CimReflectionHelpers.SetProp(t, result, "PrimitiveName", PrimitiveName);

        // Stroke
        CimReflectionHelpers.SetEnum(t, result, "CapStyle", CapStyle);
        CimReflectionHelpers.SetProp(t, result, "CloseCaps3D", CloseCaps3D);
        CimReflectionHelpers.SetEnum(t, result, "JoinStyle", JoinStyle);
        CimReflectionHelpers.SetEnum(t, result, "LineStyle3D", LineStyle3D);
        CimReflectionHelpers.SetProp(t, result, "MiterLimit", MiterLimit);
        CimReflectionHelpers.SetProp(t, result, "Width", Width);

        // Marker (all AnchorPoint variants target the same live property)
        CimReflectionHelpers.SetRecordProp(t, result, "AnchorPoint", AnchorPoint);
        CimReflectionHelpers.SetRecordProp(t, result, "AnchorPoint", AnchorPointVector);
        CimReflectionHelpers.SetRecordProp(t, result, "AnchorPoint", AnchorPointPicture);
        CimReflectionHelpers.SetEnum(t, result, "AnchorPointUnits", AnchorPointUnits);
        CimReflectionHelpers.SetProp(t, result, "AngleX", AngleX);
        CimReflectionHelpers.SetProp(t, result, "AngleY", AngleY);
        CimReflectionHelpers.SetEnum(t, result, "BillboardMode3D", BillboardMode3D);
        CimReflectionHelpers.SetEnum(t, result, "DominantSizeAxis3D", DominantSizeAxis3D);
        CimReflectionHelpers.SetRecordProp(t, result, "MarkerPlacement", MarkerPlacement);
        CimReflectionHelpers.SetProp(t, result, "OffsetX", OffsetX);
        CimReflectionHelpers.SetProp(t, result, "OffsetY", OffsetY);
        CimReflectionHelpers.SetProp(t, result, "OffsetZ", OffsetZ);
        CimReflectionHelpers.SetProp(t, result, "RotateClockwise", RotateClockwise);
        CimReflectionHelpers.SetProp(t, result, "Rotation", Rotation);
        CimReflectionHelpers.SetProp(t, result, "Size", Size);

        // Leaf-specific
        CimReflectionHelpers.SetRecordList(t, result, "Animations", Animations);
        CimReflectionHelpers.SetProp(t, result, "Color", Color);
        CimReflectionHelpers.SetProp(t, result, "ExcludeApiKey", ExcludeApiKey);
        CimReflectionHelpers.SetProp(t, result, "IsBasemapReferenceLayer", IsBasemapReferenceLayer);
        CimReflectionHelpers.SetRecordProp(t, result, "ColorRamp", ColorRamp);
        CimReflectionHelpers.SetEnum(t, result, "GradientMethod", GradientMethod);
        CimReflectionHelpers.SetProp(t, result, "GradientSize", GradientSize);
        CimReflectionHelpers.SetEnum(t, result, "GradientSizeUnits", GradientSizeUnits);
        CimReflectionHelpers.SetEnum(t, result, "GradientType", GradientType);
        CimReflectionHelpers.SetProp(t, result, "Interval", Interval);
        CimReflectionHelpers.SetRecordList(t, result, "ColorSubstitutions", ColorSubstitutions);
        CimReflectionHelpers.SetEnum(t, result, "TextureFilter", TextureFilter);
        CimReflectionHelpers.SetProp(t, result, "TintColor", TintColor);
        CimReflectionHelpers.SetProp(t, result, "Url", Url);
        CimReflectionHelpers.SetRecordProp(t, result, "LineSymbol", LineSymbol);
        CimReflectionHelpers.SetProp(t, result, "Separation", Separation);
        CimReflectionHelpers.SetProp(t, result, "Angle", Angle);
        CimReflectionHelpers.SetProp(t, result, "ScaleX", ScaleX);
        CimReflectionHelpers.SetProp(t, result, "Height", Height);
        CimReflectionHelpers.SetRecordProp(t, result, "ClippingPath", ClippingPath);
        CimReflectionHelpers.SetProp(t, result, "Depth3D", Depth3D);
        CimReflectionHelpers.SetRecordProp(t, result, "Frame", Frame);
        CimReflectionHelpers.SetRecordList(t, result, "MarkerGraphics", MarkerGraphics);
        CimReflectionHelpers.SetProp(t, result, "RespectFrame", RespectFrame);
        CimReflectionHelpers.SetProp(t, result, "ScaleSymbolsProportionally", ScaleSymbolsProportionally);
        CimReflectionHelpers.SetProp(t, result, "VerticalOrientation3D", VerticalOrientation3D);
        CimReflectionHelpers.SetRecordProp(t, result, "AnimatedSymbolProperties", AnimatedSymbolProperties);
        CimReflectionHelpers.SetProp(t, result, "InvertBackfaceTexture", InvertBackfaceTexture);
        CimReflectionHelpers.SetProp(t, result, "CharacterIndex", CharacterIndex);
        CimReflectionHelpers.SetProp(t, result, "FontFamilyName", FontFamilyName);
        CimReflectionHelpers.SetProp(t, result, "FontStyleName", FontStyleName);
        CimReflectionHelpers.SetEnum(t, result, "FontType", FontType);
        CimReflectionHelpers.SetRecordProp(t, result, "Symbol", Symbol);
        CimReflectionHelpers.SetProp(t, result, "Depth", Depth);
        CimReflectionHelpers.SetProp(t, result, "IsRestricted", IsRestricted);
        CimReflectionHelpers.SetRecordList(t, result, "LODs", LODs);
        CimReflectionHelpers.SetProp(t, result, "ModelURI", ModelURI);
        CimReflectionHelpers.SetProp(t, result, "Thumbnail", Thumbnail);
        CimReflectionHelpers.SetProp(t, result, "UseAnchorPoint", UseAnchorPoint);
        CimReflectionHelpers.SetEnum(t, result, "MaterialMode", MaterialMode);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

// ---------------------------------------------------------------------------
// Value records (non-polymorphic)
// ---------------------------------------------------------------------------

/// <summary>Protobuf serialization record for CIMColorSubstitution.</summary>
[ProtoContract(Name = "CIMColorSubstitution")]
public record CIMColorSubstitutionSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMColorSubstitutionSerializationRecord()
    {
    }

    /// <summary>The color that replaces the old color.</summary>
    [ProtoMember(1)]
    public double[]? NewColor { get; set; }

    /// <summary>The color that is replaced by the new color.</summary>
    [ProtoMember(2)]
    public double[]? OldColor { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMColorSubstitution.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = new CIMColorSubstitution();
        CimReflectionHelpers.SetProp(result.GetType(), result, "NewColor", NewColor);
        CimReflectionHelpers.SetProp(result.GetType(), result, "OldColor", OldColor);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>Protobuf serialization record for CIMAnimatedSymbolProperties.</summary>
[ProtoContract(Name = "CIMAnimatedSymbolProperties")]
public record CIMAnimatedSymbolPropertiesSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMAnimatedSymbolPropertiesSerializationRecord()
    {
    }

    /// <summary>The duration of the animation, in seconds.</summary>
    [ProtoMember(1)]
    public double? Duration { get; set; }

    /// <summary>The easing function applied to the animation.</summary>
    [ProtoMember(2)]
    public string? Easing { get; set; }

    /// <summary>Whether the animation plays.</summary>
    [ProtoMember(3)]
    public bool? PlayAnimation { get; set; }

    /// <summary>The seed used to randomize the animation start.</summary>
    [ProtoMember(4)]
    public double? RandomizeStartSeed { get; set; }

    /// <summary>Whether the animation start time is randomized.</summary>
    [ProtoMember(5)]
    public bool? RandomizeStartTime { get; set; }

    /// <summary>The delay before the animation repeats, in seconds.</summary>
    [ProtoMember(6)]
    public double? RepeatDelay { get; set; }

    /// <summary>The repeat behavior of the animation.</summary>
    [ProtoMember(7)]
    public string? RepeatType { get; set; }

    /// <summary>Whether the animation plays in reverse.</summary>
    [ProtoMember(8)]
    public bool? ReverseAnimation { get; set; }

    /// <summary>The offset applied to the animation start time, in seconds.</summary>
    [ProtoMember(9)]
    public double? StartTimeOffset { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMAnimatedSymbolProperties.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = new CIMAnimatedSymbolProperties();
        Type t = result.GetType();
        CimReflectionHelpers.SetProp(t, result, "Duration", Duration);
        CimReflectionHelpers.SetEnum(t, result, "Easing", Easing);
        CimReflectionHelpers.SetProp(t, result, "PlayAnimation", PlayAnimation);
        CimReflectionHelpers.SetProp(t, result, "RandomizeStartSeed", RandomizeStartSeed);
        CimReflectionHelpers.SetProp(t, result, "RandomizeStartTime", RandomizeStartTime);
        CimReflectionHelpers.SetProp(t, result, "RepeatDelay", RepeatDelay);
        CimReflectionHelpers.SetEnum(t, result, "RepeatType", RepeatType);
        CimReflectionHelpers.SetProp(t, result, "ReverseAnimation", ReverseAnimation);
        CimReflectionHelpers.SetProp(t, result, "StartTimeOffset", StartTimeOffset);

        return ApplyId((IProtobufSerializable)result)!;
    }
}
[ProtoContract(Name = "CIMAnimatedSymbolPropertiesCollection")]
internal record
    CIMAnimatedSymbolPropertiesCollectionSerializationRecord : MapComponentCollectionSerializationRecord<CIMAnimatedSymbolPropertiesSerializationRecord>
{
    public CIMAnimatedSymbolPropertiesCollectionSerializationRecord()
    {
    }

    public CIMAnimatedSymbolPropertiesCollectionSerializationRecord(CIMAnimatedSymbolPropertiesSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override CIMAnimatedSymbolPropertiesSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

/// <summary>Protobuf serialization record for CIMClippingPath.</summary>
[ProtoContract(Name = "CIMClippingPath")]
public record CIMClippingPathSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMClippingPathSerializationRecord()
    {
    }

    /// <summary>The type of clipping applied by the path.</summary>
    [ProtoMember(1)]
    public string? ClippingType { get; set; }

    /// <summary>The geometry that defines the clipping path.</summary>
    [ProtoMember(2)]
    public ExternalReferenceGeometryBaseSerializationRecord? Path { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMClippingPath.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = new CIMClippingPath();
        CimReflectionHelpers.SetEnum(result.GetType(), result, "ClippingType", ClippingType);
        CimReflectionHelpers.SetRecordProp(result.GetType(), result, "Path", Path);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>Protobuf serialization record for ExternalReferenceSpatialReference (Core).</summary>
[ProtoContract(Name = "ExternalReferenceSpatialReference")]
public record ExternalReferenceSpatialReferenceSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public ExternalReferenceSpatialReferenceSerializationRecord()
    {
    }

    /// <summary>The latest well-known ID of the vertical coordinate system.</summary>
    [ProtoMember(1)]
    public long? LatestVcsWkid { get; set; }

    /// <summary>The latest well-known ID of the spatial reference.</summary>
    [ProtoMember(2)]
    public long? LatestWkid { get; set; }

    /// <summary>The well-known ID of the vertical coordinate system.</summary>
    [ProtoMember(3)]
    public long? VcsWkid { get; set; }

    /// <summary>The well-known ID of the spatial reference.</summary>
    [ProtoMember(4)]
    public long? Wkid { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to an ExternalReferenceSpatialReference (Core type).
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        return ApplyId(new ExternalReferenceSpatialReference(
            latestVcsWkid: LatestVcsWkid,
            latestWkid: LatestWkid,
            vcsWkid: VcsWkid,
            wkid: Wkid))!;
    }
}

/// <summary>Protobuf serialization record for CIMVectorMarkerAnchorPoint. X and Y are strings.</summary>
[ProtoContract(Name = "CIMVectorMarkerAnchorPoint")]
public record CIMVectorMarkerAnchorPointSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMVectorMarkerAnchorPointSerializationRecord()
    {
    }

    /// <summary>The X coordinate of the anchor point.</summary>
    [ProtoMember(1)]
    public string? X { get; set; }

    /// <summary>The Y coordinate of the anchor point.</summary>
    [ProtoMember(2)]
    public string? Y { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMVectorMarkerAnchorPoint.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = new CIMAnchorPoint();
        CimReflectionHelpers.SetProp(result.GetType(), result, "X", X);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Y", Y);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>Protobuf serialization record for CIMPictureMarkerAnchorPoint. X and Y are strings.</summary>
[ProtoContract(Name = "CIMPictureMarkerAnchorPoint")]
public record CIMPictureMarkerAnchorPointSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMPictureMarkerAnchorPointSerializationRecord()
    {
    }

    /// <summary>The X coordinate of the anchor point.</summary>
    [ProtoMember(1)]
    public string? X { get; set; }

    /// <summary>The Y coordinate of the anchor point.</summary>
    [ProtoMember(2)]
    public string? Y { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMPictureMarkerAnchorPoint.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = new CIMAnchorPoint();
        CimReflectionHelpers.SetProp(result.GetType(), result, "X", X);
        CimReflectionHelpers.SetProp(result.GetType(), result, "Y", Y);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>Protobuf serialization record for CIMObjectMarker3DLOD.</summary>
[ProtoContract(Name = "CIMObjectMarker3DLOD")]
public record CIMObjectMarker3DLODSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMObjectMarker3DLODSerializationRecord()
    {
    }

    /// <summary>The number of faces in the 3D model at this level of detail.</summary>
    [ProtoMember(1)]
    public int? FaceCount { get; set; }

    /// <summary>The URI of the 3D model used at this level of detail.</summary>
    [ProtoMember(2)]
    public string? ModelURI { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMObjectMarker3DLOD.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = new CIMObjectMarker3DLOD();
        CimReflectionHelpers.SetProp(result.GetType(), result, "FaceCount", FaceCount);
        CimReflectionHelpers.SetProp(result.GetType(), result, "ModelURI", ModelURI);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>Protobuf serialization record for CIMMarkerGraphic.</summary>
[ProtoContract(Name = "CIMMarkerGraphic")]
public record CIMMarkerGraphicSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIMMarkerGraphicSerializationRecord()
    {
    }

    /// <summary>The geometry of the marker graphic.</summary>
    [ProtoMember(1)]
    public ExternalReferenceGeometryBaseSerializationRecord? Geometry { get; set; }

    /// <summary>The symbol used to draw the marker graphic.</summary>
    [ProtoMember(2)]
    public CIMSymbolBaseSerializationRecord? Symbol { get; set; }

    /// <summary>The text drawn by the marker graphic.</summary>
    [ProtoMember(3)]
    public string? TextString { get; set; }

    /// <summary>The primitive name of the marker graphic.</summary>
    [ProtoMember(4)]
    public string? PrimitiveName { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIMMarkerGraphic.
    ///     Its properties are set by reflection after construction.
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        object result = new CIMMarkerGraphic();
        Type t = result.GetType();
        CimReflectionHelpers.SetRecordProp(t, result, "Geometry", Geometry);
        CimReflectionHelpers.SetRecordProp(t, result, "Symbol", Symbol);
        CimReflectionHelpers.SetProp(t, result, "TextString", TextString);
        CimReflectionHelpers.SetProp(t, result, "PrimitiveName", PrimitiveName);

        return ApplyId((IProtobufSerializable)result)!;
    }
}

/// <summary>Protobuf serialization record for CIM3DSymbolProperties (Core positional record).</summary>
[ProtoContract(Name = "CIM3DSymbolProperties")]
public record CIM3DSymbolPropertiesSerializationRecord : MapComponentSerializationRecord
{
    /// <summary>Default constructor for protobuf deserialization.</summary>
    public CIM3DSymbolPropertiesSerializationRecord()
    {
    }

    /// <summary>The dominant size axis used when sizing the symbol in 3D.</summary>
    [ProtoMember(1)]
    public DominantSizeAxis? DominantSizeAxis3D { get; set; }

    /// <summary>The order in which rotations are applied in 3D.</summary>
    [ProtoMember(2)]
    public RotationOrder? RotationOrder3D { get; set; }

    /// <summary>The scale factor applied along the Y axis.</summary>
    [ProtoMember(3)]
    public double? ScaleY { get; set; }

    /// <summary>The scale factor applied along the Z axis.</summary>
    [ProtoMember(4)]
    public double? ScaleZ { get; set; }

    /// <summary>
    ///     Indicates whether this record represents a null value.
    /// </summary>
    [ProtoMember(1000)]
    public override bool IsNull { get; init; }

    /// <inheritdoc />
    [ProtoMember(1001)]
    public override string? Id { get; init; }

    /// <summary>
    ///     Converts this serialization record back to a CIM3DSymbolProperties (Core type).
    /// </summary>
    /// <returns>
    ///     The reconstructed <see cref="IProtobufSerializable" /> instance.
    /// </returns>
    public override IProtobufSerializable FromSerializationRecord()
    {
        return new CIM3DSymbolProperties(DominantSizeAxis3D, RotationOrder3D, ScaleY, ScaleZ);
    }
}

// The six collection records below belong to types that moved out of the Pro library during the merge. The
// source generator writes the dispatch case that names each one, but it never writes the record itself, so
// their absence surfaced as CS0246 errors pointing at GeoBlazorSerializationData.g.cs instead of at these records.

[ProtoContract(Name = "CIMClippingPathCollection")]
internal record
    CIMClippingPathCollectionSerializationRecord : MapComponentCollectionSerializationRecord<CIMClippingPathSerializationRecord>
{
    public CIMClippingPathCollectionSerializationRecord()
    {
    }

    public CIMClippingPathCollectionSerializationRecord(CIMClippingPathSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override CIMClippingPathSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

[ProtoContract(Name = "CIMColorSubstitutionCollection")]
internal record
    CIMColorSubstitutionCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    CIMColorSubstitutionSerializationRecord>
{
    public CIMColorSubstitutionCollectionSerializationRecord()
    {
    }

    public CIMColorSubstitutionCollectionSerializationRecord(CIMColorSubstitutionSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override CIMColorSubstitutionSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

[ProtoContract(Name = "CIMMarkerGraphicCollection")]
internal record
    CIMMarkerGraphicCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    CIMMarkerGraphicSerializationRecord>
{
    public CIMMarkerGraphicCollectionSerializationRecord()
    {
    }

    public CIMMarkerGraphicCollectionSerializationRecord(CIMMarkerGraphicSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override CIMMarkerGraphicSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

[ProtoContract(Name = "CIMObjectMarker3DLODCollection")]
internal record
    CIMObjectMarker3DLODCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    CIMObjectMarker3DLODSerializationRecord>
{
    public CIMObjectMarker3DLODCollectionSerializationRecord()
    {
    }

    public CIMObjectMarker3DLODCollectionSerializationRecord(CIMObjectMarker3DLODSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override CIMObjectMarker3DLODSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

[ProtoContract(Name = "ControlPointCollection")]
internal record
    ControlPointCollectionSerializationRecord : MapComponentCollectionSerializationRecord<ControlPointSerializationRecord>
{
    public ControlPointCollectionSerializationRecord()
    {
    }

    public ControlPointCollectionSerializationRecord(ControlPointSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override ControlPointSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}

[ProtoContract(Name = "VideoElementVideoCollection")]
internal record
    VideoElementVideoCollectionSerializationRecord : MapComponentCollectionSerializationRecord<
    VideoElementVideoSerializationRecord>
{
    public VideoElementVideoCollectionSerializationRecord()
    {
    }

    public VideoElementVideoCollectionSerializationRecord(VideoElementVideoSerializationRecord[] items)
    {
        Items = items;
    }

    [ProtoMember(1)]
    public sealed override VideoElementVideoSerializationRecord[]? Items { get; set; } = [];

    [ProtoMember(1000)]
    public override bool IsNull { get; init; }
}
