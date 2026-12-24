namespace dymaptic.GeoBlazor.Components.Geometries;

[Experimental("GeoBlazor_Untested", UrlFormat = "https://docs.geoblazor.com/pages/untested.html")]
[ProtobufSerializable]
public partial class Mesh
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public override GeometryType Type => GeometryType.Mesh;

    /// <inheritdoc />
    public override GeometrySerializationRecord ToProtobuf()
    {
        MeshVertexSpaceSerializationRecord? vertexSpace = VertexSpace switch
        {
            MeshGeoreferencedVertexSpace georeferenced => georeferenced.ToProtobuf(),
            MeshLocalVertexSpace local => local.ToProtobuf(),
            _ => null
        };
        return new GeometrySerializationRecord(Id.ToString(),
            Type.ToWireValue(),
            Extent?.ToProtobuf(),
            SpatialReference?.ToProtobuf())
        {
            HasM = HasM,
            HasZ = HasZ,
            Components = Components?.Select(c => c.ToProtobuf()).ToArray(),
            Transform = Transform?.ToProtobuf(),
            VertexAttributes = VertexAttributes?.ToProtobuf(),
            VertexSpace = vertexSpace
        };
    }
}