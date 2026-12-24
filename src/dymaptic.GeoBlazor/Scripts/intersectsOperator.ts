import * as intersectsOperator from '@arcgis/core/geometry/operators/intersectsOperator';
import IntersectsOperatorGenerated from './intersectsOperator.gb';
// override generated code in this file

export async function buildDotNetIntersectsOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIntersectsOperatorGenerated } = await import('./intersectsOperator.gb');
    return await buildDotNetIntersectsOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsIntersectsOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIntersectsOperatorGenerated } = await import('./intersectsOperator.gb');
    return await buildJsIntersectsOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class IntersectsOperatorWrapper extends IntersectsOperatorGenerated {

    constructor(_component?: any) {
        super(intersectsOperator);
    }
    
}
