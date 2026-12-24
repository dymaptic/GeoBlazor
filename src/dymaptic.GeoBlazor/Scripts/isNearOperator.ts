import * as isNearOperator from '@arcgis/core/geometry/operators/isNearOperator';
import IsNearOperatorGenerated from './isNearOperator.gb';
// override generated code in this file

export async function buildDotNetIsNearOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIsNearOperatorGenerated } = await import('./isNearOperator.gb');
    return await buildDotNetIsNearOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsIsNearOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIsNearOperatorGenerated } = await import('./isNearOperator.gb');
    return await buildJsIsNearOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class IsNearOperatorWrapper extends IsNearOperatorGenerated {

    constructor(_component?: any) {
        super(isNearOperator);
    }
    
}
