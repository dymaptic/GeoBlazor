import * as boundaryOperator from '@arcgis/core/geometry/operators/boundaryOperator';
import BoundaryOperatorGenerated from './boundaryOperator.gb';
import { buildDotNetGeometry, buildJsGeometry } from './geometry';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildDotNetBoundaryOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBoundaryOperatorGenerated } = await import('./boundaryOperator.gb');
    return await buildDotNetBoundaryOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsBoundaryOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBoundaryOperatorGenerated } = await import('./boundaryOperator.gb');
    return await buildJsBoundaryOperatorGenerated(dotNetObject, layerId, viewId);
}

// The logic-component loader instantiates the default export with no arguments, so this wrapper calls the
// ArcGIS operator module directly instead of the empty component the generated base would hold.
export default class BoundaryOperatorWrapper extends BoundaryOperatorGenerated {

    constructor(_component?: any) {
        super(boundaryOperator);
    }

    async execute(geometry: any): Promise<any> {
        return buildDotNetGeometry(boundaryOperator.execute(buildJsGeometry(geometry)));
    }

    async executeMany(geometries: any[]): Promise<any> {
        if (!hasValue(geometries) || geometries.length === 0) {
            return [];
        }

        const jsGeometries = geometries.map(g => buildJsGeometry(g));
        const jsResult = boundaryOperator.executeMany(jsGeometries);

        return jsResult.map(r => buildDotNetGeometry(r));
    }
}
