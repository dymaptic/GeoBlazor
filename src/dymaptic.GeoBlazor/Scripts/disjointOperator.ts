import * as disjointOperator from '@arcgis/core/geometry/operators/disjointOperator';
import DisjointOperatorGenerated from './disjointOperator.gb';
// override generated code in this file

export async function buildJsDisjointOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDisjointOperatorGenerated } = await import('./disjointOperator.gb');
    return await buildJsDisjointOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetDisjointOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDisjointOperatorGenerated } = await import('./disjointOperator.gb');
    return await buildDotNetDisjointOperatorGenerated(jsObject, layerId, viewId);
}

export default class DisjointOperatorWrapper extends DisjointOperatorGenerated {

    constructor(_component?: any) {
        super(disjointOperator);
    }
    
}
