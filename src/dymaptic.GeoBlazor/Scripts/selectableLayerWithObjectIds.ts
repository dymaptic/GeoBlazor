// override generated code in this file
import SelectableLayerWithObjectIdsGenerated from './selectableLayerWithObjectIds.gb';
import type {SelectableLayerWithObjectIds} from '@arcgis/core/views/selection/types';

export default class SelectableLayerWithObjectIdsWrapper extends SelectableLayerWithObjectIdsGenerated {

    constructor(component: SelectableLayerWithObjectIds) {
        super(component);
    }

}

export async function buildDotNetSelectableLayerWithObjectIds(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectableLayerWithObjectIdsGenerated } = await import('./selectableLayerWithObjectIds.gb');
    return await buildDotNetSelectableLayerWithObjectIdsGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectableLayerWithObjectIds(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectableLayerWithObjectIdsGenerated } = await import('./selectableLayerWithObjectIds.gb');
    return await buildJsSelectableLayerWithObjectIdsGenerated(dotNetObject, layerId, viewId);
}
