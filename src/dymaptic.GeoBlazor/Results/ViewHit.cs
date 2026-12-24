namespace dymaptic.GeoBlazor.Results;

/// <summary>
///     Object specification for the <see cref="HitTestResult.Results" />.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#ViewHit">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
/// <param name="MapPoint">
///     The point geometry in the spatial reference of the view corresponding with the input screen coordinates.
/// </param>
[JsonConverter(typeof(MultiTypeConverter<ViewHit>))]
[ProtobufSerializable]
public abstract record ViewHit(Point MapPoint) : IProtobufSerializable<ViewHitSerializationRecord>, IViewHit
{
    /// <summary>
    ///    The type of hit result.
    /// </summary>
    public abstract ViewHitType Type { get; }

    /// <inheritdoc />
    public virtual ViewHitSerializationRecord ToProtobuf()
    {
        return new ViewHitSerializationRecord(Type.ToWireValue(), MapPoint.ToProtobuf(), null, null, null);
    }
}