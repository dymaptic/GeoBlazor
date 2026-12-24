namespace dymaptic.GeoBlazor.Components;

public partial class ExternalReferenceSpatialReference : IProtobufSerializable<ExternalReferenceSpatialReferenceSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this ExternalReferenceSpatialReference to its Protobuf serialization record.
    /// </summary>
    public ExternalReferenceSpatialReferenceSerializationRecord ToProtobuf()
    {
        return new ExternalReferenceSpatialReferenceSerializationRecord
        {
            Id = Id.ToString(),
            LatestVcsWkid = LatestVcsWkid,
            LatestWkid = LatestWkid,
            VcsWkid = VcsWkid,
            Wkid = Wkid
        };
    }
}