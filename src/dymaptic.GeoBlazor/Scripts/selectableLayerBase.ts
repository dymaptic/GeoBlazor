// override generated code in this file
import SelectableLayerBaseGenerated from './selectableLayerBase.gb';
import type {SelectableLayerBase} from '@arcgis/core/views/selection/types';

export default class SelectableLayerBaseWrapper extends SelectableLayerBaseGenerated {

    constructor(component: SelectableLayerBase) {
        super(component);
    }

}

export async function buildDotNetSelectableLayerBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectableLayerBaseGenerated } = await import('./selectableLayerBase.gb');
    return await buildDotNetSelectableLayerBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectableLayerBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectableLayerBaseGenerated } = await import('./selectableLayerBase.gb');
    return await buildJsSelectableLayerBaseGenerated(dotNetObject, layerId, viewId);
}
