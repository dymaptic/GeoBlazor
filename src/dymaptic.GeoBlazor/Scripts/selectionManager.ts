import type SelectionManager from '@arcgis/core/views/SelectionManager';
import SelectionManagerGenerated from './selectionManager.gb';

export async function buildDotNetSelectionManager(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectionManagerGenerated } = await import('./selectionManager.gb');
    return await buildDotNetSelectionManagerGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectionManager(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectionManagerGenerated } = await import('./selectionManager.gb');
    return await buildJsSelectionManagerGenerated(dotNetObject, layerId, viewId);
}

export default class SelectionManagerWrapper extends SelectionManagerGenerated {

    constructor(component: SelectionManager) {
        super(component);
    }

}
