import * as convexHullOperator from '@arcgis/core/geometry/operators/convexHullOperator';
import ConvexHullOperatorGenerated from './convexHullOperator.gb';
import { buildDotNetGeometry, buildJsGeometry } from './geometry';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildDotNetConvexHullOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetConvexHullOperatorGenerated } = await import('./convexHullOperator.gb');
    return await buildDotNetConvexHullOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsConvexHullOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsConvexHullOperatorGenerated } = await import('./convexHullOperator.gb');
    return await buildJsConvexHullOperatorGenerated(dotNetObject, layerId, viewId);
}

// The logic-component loader instantiates the default export with no arguments, so this wrapper calls the
// ArcGIS operator module directly instead of the empty component the generated base would hold.
export default class ConvexHullOperatorWrapper extends ConvexHullOperatorGenerated {

    constructor(_component?: any) {
        super(convexHullOperator);
    }

    async execute(geometry: any): Promise<any> {
        return buildDotNetGeometry(convexHullOperator.execute(buildJsGeometry(geometry)));
    }

    async executeMany(geometries: any[], options?: any | null): Promise<any> {
        if (!hasValue(geometries) || geometries.length === 0) {
            return [];
        }

        const jsGeometries = geometries.map(g => buildJsGeometry(g));
        const jsResult = convexHullOperator.executeMany(jsGeometries, options);

        return jsResult.map(r => buildDotNetGeometry(r));
    }

    async isConvex(geometry: any): Promise<any> {
        return convexHullOperator.isConvex(buildJsGeometry(geometry));
    }
}
