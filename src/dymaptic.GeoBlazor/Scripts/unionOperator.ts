import * as unionOperator from '@arcgis/core/geometry/operators/unionOperator';
import UnionOperatorGenerated from './unionOperator.gb';
// override generated code in this file

export async function buildJsUnionOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUnionOperatorGenerated } = await import('./unionOperator.gb');
    return await buildJsUnionOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetUnionOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUnionOperatorGenerated } = await import('./unionOperator.gb');
    return await buildDotNetUnionOperatorGenerated(jsObject, layerId, viewId);
}

export default class UnionOperatorWrapper extends UnionOperatorGenerated {

    constructor(_component?: any) {
        super(unionOperator);
    }
    
}
