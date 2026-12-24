import * as distanceOperator from '@arcgis/core/geometry/operators/distanceOperator';
import DistanceOperatorGenerated from './distanceOperator.gb';
// override generated code in this file

export async function buildDotNetDistanceOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDistanceOperatorGenerated } = await import('./distanceOperator.gb');
    return await buildDotNetDistanceOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsDistanceOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDistanceOperatorGenerated } = await import('./distanceOperator.gb');
    return await buildJsDistanceOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class DistanceOperatorWrapper extends DistanceOperatorGenerated {

    constructor(_component?: any) {
        super(distanceOperator);
    }
    
}
