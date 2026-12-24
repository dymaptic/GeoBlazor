import * as centroidOperator from '@arcgis/core/geometry/operators/centroidOperator';
import CentroidOperatorGenerated from './centroidOperator.gb';
import { buildDotNetGeometry, buildJsGeometry } from './geometry';
// override generated code in this file

export async function buildDotNetCentroidOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCentroidOperatorGenerated } = await import('./centroidOperator.gb');
    return await buildDotNetCentroidOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsCentroidOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCentroidOperatorGenerated } = await import('./centroidOperator.gb');
    return await buildJsCentroidOperatorGenerated(dotNetObject, layerId, viewId);
}

// The logic-component loader instantiates the default export with no arguments, so this wrapper calls the
// ArcGIS operator module directly instead of the empty component the generated base would hold.
export default class CentroidOperatorWrapper extends CentroidOperatorGenerated {

    constructor(_component?: any) {
        super(centroidOperator);
    }

    async execute(geometry: any): Promise<any> {
        return buildDotNetGeometry(centroidOperator.execute(buildJsGeometry(geometry)));
    }
}
