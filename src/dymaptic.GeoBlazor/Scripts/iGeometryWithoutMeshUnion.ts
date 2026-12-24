import { buildJsIGeometryWithoutMeshUnionGenerated } from './iGeometryWithoutMeshUnion.gb';
import { hasValue } from './geoBlazor';

export async function buildDotNetIGeometryWithoutMeshUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    if (!hasValue(jsObject)) {
        return null;
    }

    // The generated dispatch probes `Object.hasOwn(jsObject, 'centroid')` and friends, but ArcGIS keeps those
    // accessors on the prototype, so the probe misses them. A polygon from an operator fell through to raw
    // serialization that way, which drops the computed `extent` and leaves the .NET Extent null. Dispatch on a
    // property every instance of the type actually carries, then let the concrete builder assemble the payload
    // the .NET side expects.
    if (hasValue(jsObject.rings)) {
        const { buildDotNetPolygon } = await import('./polygon');

        return buildDotNetPolygon(jsObject);
    }

    if (hasValue(jsObject.curvePaths) || hasValue(jsObject.paths)) {
        const { buildDotNetPolyline } = await import('./polyline');

        return buildDotNetPolyline(jsObject);
    }

    if (hasValue(jsObject.points)) {
        const { buildDotNetMultipoint } = await import('./multipoint');

        return buildDotNetMultipoint(jsObject);
    }

    if (hasValue(jsObject.latitude) || hasValue(jsObject.longitude)) {
        const { buildDotNetPoint } = await import('./point');

        return buildDotNetPoint(jsObject);
    }

    if (hasValue(jsObject.xmin) || hasValue(jsObject.center)) {
        const { buildDotNetExtent } = await import('./extent');

        return buildDotNetExtent(jsObject);
    }

    const { buildDotNetIGeometryWithoutMeshUnionGenerated } = await import('./iGeometryWithoutMeshUnion.gb');

    return await buildDotNetIGeometryWithoutMeshUnionGenerated(jsObject, layerId, viewId);
}

export function buildJsIGeometryWithoutMeshUnion(dotNetObject: any): any {
    return buildJsIGeometryWithoutMeshUnionGenerated(dotNetObject);
}
