import type Circuit from '@arcgis/core/networks/support/Circuit';
import CircuitGenerated from './circuit.gb';

export async function buildDotNetCircuit(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetCircuitGenerated } = await import('./circuit.gb');
    return await buildDotNetCircuitGenerated(jsObject, layerId, viewId);
}

export async function buildJsCircuit(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsCircuitGenerated } = await import('./circuit.gb');
    return await buildJsCircuitGenerated(dotNetObject, layerId, viewId);
}

export default class CircuitWrapper extends CircuitGenerated {

    constructor(component: Circuit) {
        super(component);
    }

}
