namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.model.routehit">GeoBlazor Docs</a>
///     Object specification for the route hit results returned from <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-RouteLayer.html">RouteLayer</a> in <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#HitTestResult">HitTestResult</a> of the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#hitTest">hitTest()</a> method.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#RouteHit">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
/// <param name="MapPoint">
///     The point geometry in the spatial reference of the view corresponding with the input screen coordinates.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#RouteHit">ArcGIS Maps SDK for JavaScript</a>
/// </param>
/// <param name="NetworkFeature">
///     The route hit test will contain all intersecting network elements, which includes one of the following: DirectionLine, DirectionPoint, PointBarrier, PolylineBarrier, PolygonBarrier, Stop, or RouteInfo.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#RouteHit">ArcGIS Maps SDK for JavaScript</a>
/// </param>
/// <param name="LayerId">
///     The route layer ID that contains the element.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#RouteHit">ArcGIS Maps SDK for JavaScript</a>
/// </param>
[CodeGenerationIgnore]
[ProtobufSerializable]
public record RouteHit(
    Point MapPoint,
    IMapViewRouteHitNetworkFeature NetworkFeature,
    Guid LayerId) : ViewHit(MapPoint)
{
    /// <inheritdoc />
    public override ViewHitType Type => ViewHitType.Route;

    /// <inheritdoc />
    public override ViewHitSerializationRecord ToProtobuf()
    {
        return new ViewHitSerializationRecord(Type.ToWireValue(), MapPoint.ToProtobuf(),
            null, LayerId.ToString(), null, null,
            null, NetworkFeature.ToProtobuf());
    }
}