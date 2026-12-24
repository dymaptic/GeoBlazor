import * as lengthOperator from '@arcgis/core/geometry/operators/lengthOperator';
import LengthOperatorGenerated from './lengthOperator.gb';
// override generated code in this file

export async function buildJsLengthOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLengthOperatorGenerated } = await import('./lengthOperator.gb');
    return await buildJsLengthOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetLengthOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLengthOperatorGenerated } = await import('./lengthOperator.gb');
    return await buildDotNetLengthOperatorGenerated(jsObject, layerId, viewId);
}

export default class LengthOperatorWrapper extends LengthOperatorGenerated {

    constructor(_component?: any) {
        super(lengthOperator);
    }
    
}
