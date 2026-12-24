namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMColorSubstitution : IProtobufSerializable<CIMColorSubstitutionSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMColorSubstitution to its Protobuf serialization record.
    /// </summary>
    public CIMColorSubstitutionSerializationRecord ToProtobuf()
    {
        return new CIMColorSubstitutionSerializationRecord
        {
            Id = Id.ToString(),
            NewColor = NewColor?.ToArray(),
            OldColor = OldColor?.ToArray()
        };
    }
}