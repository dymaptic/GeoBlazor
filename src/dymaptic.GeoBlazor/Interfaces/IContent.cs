namespace dymaptic.GeoBlazor.Interfaces;

[ProtobufSerializable]
public partial interface IContent : IProtobufSerializable<ContentSerializationRecord>, IMapComponent
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     The type of Popup Content
    /// </summary>
    ContentType Type { get; }
}