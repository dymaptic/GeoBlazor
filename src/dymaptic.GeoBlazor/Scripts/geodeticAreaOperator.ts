import * as geodeticAreaOperator from '@arcgis/core/geometry/operators/geodeticAreaOperator';
import GeodeticAreaOperatorGenerated from './geodeticAreaOperator.gb';
// override generated code in this file

export async function buildDotNetGeodeticAreaOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeodeticAreaOperatorGenerated } = await import('./geodeticAreaOperator.gb');
    return await buildDotNetGeodeticAreaOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsGeodeticAreaOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeodeticAreaOperatorGenerated } = await import('./geodeticAreaOperator.gb');
    return await buildJsGeodeticAreaOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class GeodeticAreaOperatorWrapper extends GeodeticAreaOperatorGenerated {

    constructor(_component?: any) {
        super(geodeticAreaOperator);
    }
    
}
