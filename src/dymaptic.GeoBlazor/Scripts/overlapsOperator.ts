import * as overlapsOperator from '@arcgis/core/geometry/operators/overlapsOperator';
import OverlapsOperatorGenerated from './overlapsOperator.gb';
// override generated code in this file

export async function buildJsOverlapsOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOverlapsOperatorGenerated } = await import('./overlapsOperator.gb');
    return await buildJsOverlapsOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetOverlapsOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOverlapsOperatorGenerated } = await import('./overlapsOperator.gb');
    return await buildDotNetOverlapsOperatorGenerated(jsObject, layerId, viewId);
}

export default class OverlapsOperatorWrapper extends OverlapsOperatorGenerated {

    constructor(_component?: any) {
        super(overlapsOperator);
    }
    
}
