import * as extendOperator from '@arcgis/core/geometry/operators/extendOperator';
import ExtendOperatorGenerated from './extendOperator.gb';
// override generated code in this file

export async function buildDotNetExtendOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetExtendOperatorGenerated } = await import('./extendOperator.gb');
    return await buildDotNetExtendOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsExtendOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsExtendOperatorGenerated } = await import('./extendOperator.gb');
    return await buildJsExtendOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class ExtendOperatorWrapper extends ExtendOperatorGenerated {

    constructor(_component?: any) {
        super(extendOperator);
    }
    
}
