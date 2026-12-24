import * as areaOperator from '@arcgis/core/geometry/operators/areaOperator';
import AreaOperatorGenerated from './areaOperator.gb';
// override generated code in this file

export async function buildDotNetAreaOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAreaOperatorGenerated } = await import('./areaOperator.gb');
    return await buildDotNetAreaOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsAreaOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAreaOperatorGenerated } = await import('./areaOperator.gb');
    return await buildJsAreaOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class AreaOperatorWrapper extends AreaOperatorGenerated {

    constructor(_component?: any) {
        super(areaOperator);
    }
    
}
