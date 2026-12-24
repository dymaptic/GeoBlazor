import * as geodeticLengthOperator from '@arcgis/core/geometry/operators/geodeticLengthOperator';
import GeodeticLengthOperatorGenerated from './geodeticLengthOperator.gb';
// override generated code in this file

export async function buildDotNetGeodeticLengthOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeodeticLengthOperatorGenerated } = await import('./geodeticLengthOperator.gb');
    return await buildDotNetGeodeticLengthOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsGeodeticLengthOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeodeticLengthOperatorGenerated } = await import('./geodeticLengthOperator.gb');
    return await buildJsGeodeticLengthOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class GeodeticLengthOperatorWrapper extends GeodeticLengthOperatorGenerated {

    constructor(_component?: any) {
        super(geodeticLengthOperator);
    }
    
}
