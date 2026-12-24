namespace dymaptic.GeoBlazor.Interfaces;

public partial interface INetworkFeature : IMapViewRouteHitNetworkFeature
{
    // ArcGIS declares the same seven-member union twice: once as NetworkFeature, and once as the type of
    // MapView.RouteHit.networkFeature. The parse produced two interfaces, but only INetworkFeature was ever listed on
    // the seven records (Stop, RouteInfo, DirectionPoint, DirectionLine, PointBarrier, PolylineBarrier,
    // PolygonBarrier), so no record was an IMapViewRouteHitNetworkFeature and RouteHit.NetworkFeature always read
    // back as null. Deriving one interface from the other makes every record both without touching the generated
    // record declarations.
    // Add custom code to this file to override generated code

}
