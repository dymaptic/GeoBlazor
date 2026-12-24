namespace dymaptic.GeoBlazor.Results;

internal record RouteSolveResultWithoutGraphics(
    NAMessage[] Messages,
    RouteResultWithoutGraphics[] RouteResults);