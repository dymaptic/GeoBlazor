import * as equalsOperator from '@arcgis/core/geometry/operators/equalsOperator';
import EqualsOperatorGenerated from './equalsOperator.gb';
// override generated code in this file

export async function buildDotNetEqualsOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEqualsOperatorGenerated } = await import('./equalsOperator.gb');
    return await buildDotNetEqualsOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsEqualsOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEqualsOperatorGenerated } = await import('./equalsOperator.gb');
    return await buildJsEqualsOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class EqualsOperatorWrapper extends EqualsOperatorGenerated {

    constructor(_component?: any) {
        super(equalsOperator);
    }
    
}
