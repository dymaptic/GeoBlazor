import type CircuitSection from '@arcgis/core/networks/support/CircuitSection';
import CircuitSectionGenerated from './circuitSection.gb';
export async function buildDotNetCircuitSection(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCircuitSectionGenerated } = await import('./circuitSection.gb');
    return await buildDotNetCircuitSectionGenerated(jsObject, layerId, viewId);
}

export async function buildJsCircuitSection(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCircuitSectionGenerated } = await import('./circuitSection.gb');
    return await buildJsCircuitSectionGenerated(dotNetObject, layerId, viewId);
}

export default class CircuitSectionWrapper extends CircuitSectionGenerated {

    constructor(component: CircuitSection) {
        super(component);
    }

}
