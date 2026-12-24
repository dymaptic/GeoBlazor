// override generated code in this file
import SelectableLayerViewWithObjectIdsGenerated from './selectableLayerViewWithObjectIds.gb';
import type {SelectableLayerViewWithObjectIds} from '@arcgis/core/views/selection/types';

export default class SelectableLayerViewWithObjectIdsWrapper extends SelectableLayerViewWithObjectIdsGenerated {

    constructor(component: SelectableLayerViewWithObjectIds) {
        super(component);
    }

}

export async function buildDotNetSelectableLayerViewWithObjectIds(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectableLayerViewWithObjectIdsGenerated } =
        await import('./selectableLayerViewWithObjectIds.gb');
    return await buildDotNetSelectableLayerViewWithObjectIdsGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectableLayerViewWithObjectIds(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectableLayerViewWithObjectIdsGenerated } = await import('./selectableLayerViewWithObjectIds.gb');
    return await buildJsSelectableLayerViewWithObjectIdsGenerated(dotNetObject, layerId, viewId);
}
