import * as touchesOperator from '@arcgis/core/geometry/operators/touchesOperator';
import TouchesOperatorGenerated from './touchesOperator.gb';
// override generated code in this file

export async function buildJsTouchesOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTouchesOperatorGenerated } = await import('./touchesOperator.gb');
    return await buildJsTouchesOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetTouchesOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTouchesOperatorGenerated } = await import('./touchesOperator.gb');
    return await buildDotNetTouchesOperatorGenerated(jsObject, layerId, viewId);
}

export default class TouchesOperatorWrapper extends TouchesOperatorGenerated {

    constructor(_component?: any) {
        super(touchesOperator);
    }
    
}
