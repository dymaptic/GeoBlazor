// override generated code in this file
import CircuitManagerGenerated from './circuitManager.gb';
import type CircuitManager from '@arcgis/core/networks/CircuitManager';

export default class CircuitManagerWrapper extends CircuitManagerGenerated {

    constructor(component: CircuitManager) {
        super(component);
    }

}

export async function buildDotNetCircuitManager(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCircuitManagerGenerated } = await import('./circuitManager.gb');
    return await buildDotNetCircuitManagerGenerated(jsObject, layerId, viewId);
}

export async function buildJsCircuitManager(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCircuitManagerGenerated } = await import('./circuitManager.gb');
    return await buildJsCircuitManagerGenerated(dotNetObject, layerId, viewId);
}
