namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.model.mediahit">GeoBlazor Docs</a>
///     Object specification for the media hit results returned from <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-MediaLayer.html">MediaLayer</a> in <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#HitTestResult">HitTestResult</a> of the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#hitTest">hitTest()</a> method.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#MediaHit">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
/// <param name="Distance">
///     Gets the distance from the camera to the hit location in the media content.
/// </param>
/// <param name="Element">
///     An element representing a media element in <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-MediaLayer.html#source">MediaLayer.source</a> that intersects the input screen coordinates.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#MediaHit">ArcGIS Maps SDK for JavaScript</a>
/// </param>
/// <param name="LayerId">
///     The media layer ID that contains the element.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#MediaHit">ArcGIS Maps SDK for JavaScript</a>
/// </param>
/// <param name="MapPoint">
///     The point geometry in the spatial reference of the view corresponding with the input screen coordinates.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#MediaHit">ArcGIS Maps SDK for JavaScript</a>
/// </param>
/// <param name="SourcePoint">
///     _Since 4.28_ An object representing a point on the element.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#MediaHit">ArcGIS Maps SDK for JavaScript</a>
/// </param>
[ProtobufSerializable]
[CodeGenerationIgnore]
public record MediaHit(
    double Distance,
    IMediaElement Element,
    Guid LayerId,
    Point MapPoint,
    SourcePoint? SourcePoint = null) : ViewHit(MapPoint), IViewHit
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public override ViewHitType Type => ViewHitType.Media;

    /// <inheritdoc />
    public override ViewHitSerializationRecord ToProtobuf()
    {
        return new ViewHitSerializationRecord(Type.ToWireValue(), MapPoint.ToProtobuf(),
            null, LayerId.ToString(), Distance, Element.ToProtobuf(), SourcePoint?.ToProtobuf());
    }
}