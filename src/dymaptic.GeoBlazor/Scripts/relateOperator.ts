import * as relateOperator from '@arcgis/core/geometry/operators/relateOperator';
import RelateOperatorGenerated from './relateOperator.gb';
// override generated code in this file

export async function buildJsRelateOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRelateOperatorGenerated } = await import('./relateOperator.gb');
    return await buildJsRelateOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetRelateOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRelateOperatorGenerated } = await import('./relateOperator.gb');
    return await buildDotNetRelateOperatorGenerated(jsObject, layerId, viewId);
}

export default class RelateOperatorWrapper extends RelateOperatorGenerated {

    constructor(_component?: any) {
        super(relateOperator);
    }
    
}
