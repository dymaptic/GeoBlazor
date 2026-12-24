namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class MediaContent : IProtobufSerializable<ContentSerializationRecord>
{


    /// <inheritdoc/>
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case MediaInfo mediaInfo:
                MediaInfos ??= [];
                MediaInfos = [.. MediaInfos, mediaInfo];
                break;
            default:
                await base.RegisterChildComponent(child);
                break;
        }
    }

    /// <inheritdoc/>
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case MediaInfo mediaInfo:
                MediaInfos = MediaInfos?.Except([mediaInfo]).ToList();
                break;
            default:
                await base.UnregisterChildComponent(child);
                break;
        }
    }

    /// <inheritdoc/>
    public ContentSerializationRecord ToProtobuf()
    {
        return new ContentSerializationRecord(Id.ToString(), Type.ToWireValue())
        {
            ActiveMediaInfoIndex = ActiveMediaInfoIndex,
            Description = Description,
            Title = Title,
            MediaInfos = MediaInfos?.Select(x => x.ToProtobuf()).ToArray()
        };
    }
}