import * as geodeticDistanceOperator from '@arcgis/core/geometry/operators/geodeticDistanceOperator';
import GeodeticDistanceOperatorGenerated from './geodeticDistanceOperator.gb';
// override generated code in this file

export async function buildDotNetGeodeticDistanceOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeodeticDistanceOperatorGenerated } = await import('./geodeticDistanceOperator.gb');
    return await buildDotNetGeodeticDistanceOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsGeodeticDistanceOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeodeticDistanceOperatorGenerated } = await import('./geodeticDistanceOperator.gb');
    return await buildJsGeodeticDistanceOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class GeodeticDistanceOperatorWrapper extends GeodeticDistanceOperatorGenerated {

    constructor(_component?: any) {
        super(geodeticDistanceOperator);
    }
    
}
