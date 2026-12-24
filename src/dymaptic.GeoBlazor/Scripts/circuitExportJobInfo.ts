// override generated code in this file
import CircuitExportJobInfoGenerated from './circuitExportJobInfo.gb';
import type CircuitExportJobInfo from '@arcgis/core/networks/support/CircuitExportJobInfo';

export default class CircuitExportJobInfoWrapper extends CircuitExportJobInfoGenerated {

    constructor(component: CircuitExportJobInfo) {
        super(component);
    }

}

export async function buildDotNetCircuitExportJobInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCircuitExportJobInfoGenerated } = await import('./circuitExportJobInfo.gb');
    return await buildDotNetCircuitExportJobInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsCircuitExportJobInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCircuitExportJobInfoGenerated } = await import('./circuitExportJobInfo.gb');
    return await buildJsCircuitExportJobInfoGenerated(dotNetObject, layerId, viewId);
}
