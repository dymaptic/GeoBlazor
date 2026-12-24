namespace dymaptic.GeoBlazor.Results;

[ProtobufSerializable]
public partial record HitTestResult : IProtobufSerializable<HitTestResultSerializationRecord>
{
    /// <summary>
    ///     Ground intersection result, only applies to SceneViews. The ground hit result will always be returned, even if the ground was excluded from the hitTest.
    /// </summary>
    public GroundIntersectionResult? Ground { get; init; }

    /// <inheritdoc />
    public HitTestResultSerializationRecord ToProtobuf()
    {
        return new HitTestResultSerializationRecord(
            ScreenPoint?.ToProtobuf(),
            // All concrete hits (GraphicHit/MediaHit/RouteHit) derive from ViewHit.
            Results.OfType<ViewHit>().Select(v => v.ToProtobuf()).ToArray(),
            Ground is null
                ? null
                : new GroundIntersectionResultSerializationRecord(Ground.MapPoint.ToProtobuf(), Ground.Distance));
    }
}