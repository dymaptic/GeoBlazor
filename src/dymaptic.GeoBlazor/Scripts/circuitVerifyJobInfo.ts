// override generated code in this file
import CircuitVerifyJobInfoGenerated from './circuitVerifyJobInfo.gb';
import type CircuitVerifyJobInfo from '@arcgis/core/networks/support/CircuitVerifyJobInfo';

export default class CircuitVerifyJobInfoWrapper extends CircuitVerifyJobInfoGenerated {

    constructor(component: CircuitVerifyJobInfo) {
        super(component);
    }

}

export async function buildDotNetCircuitVerifyJobInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCircuitVerifyJobInfoGenerated } = await import('./circuitVerifyJobInfo.gb');
    return await buildDotNetCircuitVerifyJobInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsCircuitVerifyJobInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCircuitVerifyJobInfoGenerated } = await import('./circuitVerifyJobInfo.gb');
    return await buildJsCircuitVerifyJobInfoGenerated(dotNetObject, layerId, viewId);
}
