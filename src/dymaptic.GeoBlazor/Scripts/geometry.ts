import {buildDotNetPoint, buildJsPoint} from './point';
import {buildDotNetPolygon, buildJsPolygon} from './polygon';
import {buildDotNetPolyline, buildJsPolyline} from './polyline';
import {buildDotNetExtent, buildJsExtent} from './extent';
import {buildDotNetMultipoint, buildJsMultipoint} from './multipoint';
import {buildDotNetMesh, buildJsMesh} from './mesh';
import {
    hasValue,
} from './geoBlazor';

export function buildDotNetGeometry(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    let dotNetGeometry: any;
    switch (jsObject?.type) {
        case 'point':
            return buildDotNetPoint(jsObject);
        case 'polyline':
            dotNetGeometry = buildDotNetPolyline(jsObject);
            break;
        case 'polygon':
            dotNetGeometry = buildDotNetPolygon(jsObject);
            break;
        case 'extent':
            return buildDotNetExtent(jsObject);
        case 'multipoint':
            dotNetGeometry = buildDotNetMultipoint(jsObject);
            break;
        case 'mesh':
            return buildDotNetMesh(jsObject);
        default:
            return undefined;
    }

    // Geometries returned from the operator API (e.g. unionOperator) do not always expose
    // a cached `extent`, which previously left the .NET Geometry.Extent null (breaking
    // e.g. view.GoTo(extent)). Use ArcGIS to compute a missing extent.
    if (hasValue(dotNetGeometry) && !hasValue(dotNetGeometry.extent)) {
        const jsExtent = getArcGisExtent(jsObject, dotNetGeometry);
        if (hasValue(jsExtent)) {
            dotNetGeometry.extent = buildDotNetExtent(jsExtent);
        }
    }

    return dotNetGeometry;
}

// Returns the ArcGIS-computed extent for a geometry. Prefers the geometry's own `.extent`
// (computed lazily by the SDK, including Z/M bounds); when an operator result doesn't
// expose one, rebuilds a typed ArcGIS geometry from the same coordinates so the SDK
// recomputes it, rather than calculating the bounding box by hand.
function getArcGisExtent(geometry: any, dotNetGeometry: any): any {
    if (hasValue(geometry?.extent)) {
        return geometry.extent;
    }
    const rebuilt = buildJsGeometry(dotNetGeometry);
    return rebuilt?.extent ?? null;
}

export function buildJsGeometry(dotNetObject: any): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }
    switch (dotNetObject?.type) {
        case 'point':
            return buildJsPoint(dotNetObject);
        case 'polyline':
            return buildJsPolyline(dotNetObject);
        case 'polygon':
            return buildJsPolygon(dotNetObject);
        case 'extent':
            return buildJsExtent(dotNetObject);
        case 'multipoint':
            return buildJsMultipoint(dotNetObject);
        case 'mesh':
            return buildJsMesh(dotNetObject);
    }

    return dotNetObject as any;
}
