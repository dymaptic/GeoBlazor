import * as crossesOperator from '@arcgis/core/geometry/operators/crossesOperator';
import CrossesOperatorGenerated from './crossesOperator.gb';
// override generated code in this file

export async function buildDotNetCrossesOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCrossesOperatorGenerated } = await import('./crossesOperator.gb');
    return await buildDotNetCrossesOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsCrossesOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCrossesOperatorGenerated } = await import('./crossesOperator.gb');
    return await buildJsCrossesOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class CrossesOperatorWrapper extends CrossesOperatorGenerated {

    constructor(_component?: any) {
        super(crossesOperator);
    }
    
}
