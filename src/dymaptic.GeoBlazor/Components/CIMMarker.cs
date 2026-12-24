namespace dymaptic.GeoBlazor.Components;

public partial class CIMMarker
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Populates the shared <see cref="CIMMarker"/> properties (plus the base symbol layer properties)
    ///     onto a <see cref="CIMSymbolLayerBaseSerializationRecord"/>.
    ///     <para>
    ///         <c>AnchorPoint</c> and <c>AnchorPointUnits</c> are intentionally NOT set here: the vector and
    ///         picture markers shadow both with distinct types that map to dedicated record fields, so each
    ///         marker leaf sets its own anchor-point mapping. The shadowed <c>Effects</c> is likewise set per leaf.
    ///     </para>
    /// </summary>
    protected void PopulateMarker(CIMSymbolLayerBaseSerializationRecord record)
    {
        PopulateSymbolLayerBase(record);
        record.AngleX = AngleX;
        record.AngleY = AngleY;
        record.BillboardMode3D = BillboardMode3D?.ToString();
        record.DominantSizeAxis3D = DominantSizeAxis3D?.ToString();
        record.MarkerPlacement = MarkerPlacement is null
            ? null
            : ((IProtobufSerializable<CIMMarkerPlacementBaseSerializationRecord>)MarkerPlacement).ToProtobuf();
        record.OffsetX = OffsetX;
        record.OffsetY = OffsetY;
        record.OffsetZ = OffsetZ;
        record.RotateClockwise = RotateClockwise;
        record.Rotation = Rotation;
        record.Size = Size;
    }
}