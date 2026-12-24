import * as withinOperator from '@arcgis/core/geometry/operators/withinOperator';
import WithinOperatorGenerated from './withinOperator.gb';
// override generated code in this file

export async function buildJsWithinOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWithinOperatorGenerated } = await import('./withinOperator.gb');
    return await buildJsWithinOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetWithinOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWithinOperatorGenerated } = await import('./withinOperator.gb');
    return await buildDotNetWithinOperatorGenerated(jsObject, layerId, viewId);
}

export default class WithinOperatorWrapper extends WithinOperatorGenerated {

    constructor(_component?: any) {
        super(withinOperator);
    }
    
}
