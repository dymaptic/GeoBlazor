import type Subcircuit from '@arcgis/core/networks/support/Subcircuit';
import SubcircuitGenerated from './subcircuit.gb';
export async function buildDotNetSubcircuit(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSubcircuitGenerated } = await import('./subcircuit.gb');
    return await buildDotNetSubcircuitGenerated(jsObject, layerId, viewId);
}

export async function buildJsSubcircuit(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSubcircuitGenerated } = await import('./subcircuit.gb');
    return await buildJsSubcircuitGenerated(dotNetObject, layerId, viewId);
}

export default class SubcircuitWrapper extends SubcircuitGenerated {

    constructor(component: Subcircuit) {
        super(component);
    }

}
