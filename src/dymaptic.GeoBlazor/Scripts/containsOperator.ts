import * as containsOperator from '@arcgis/core/geometry/operators/containsOperator';
import ContainsOperatorGenerated from './containsOperator.gb';
// override generated code in this file

export async function buildJsContainsOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsContainsOperatorGenerated } = await import('./containsOperator.gb');
    return await buildJsContainsOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetContainsOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetContainsOperatorGenerated } = await import('./containsOperator.gb');
    return await buildDotNetContainsOperatorGenerated(jsObject, layerId, viewId);
}

export default class ContainsOperatorWrapper extends ContainsOperatorGenerated {

    constructor(_component?: any) {
        super(containsOperator);
    }
    
}
