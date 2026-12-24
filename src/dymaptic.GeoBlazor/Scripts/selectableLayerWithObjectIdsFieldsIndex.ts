// override generated code in this file
import SelectableLayerWithObjectIdsFieldsIndexGenerated from './selectableLayerWithObjectIdsFieldsIndex.gb';

export default class SelectableLayerWithObjectIdsFieldsIndexWrapper
    extends SelectableLayerWithObjectIdsFieldsIndexGenerated {

    constructor(component: any) {
        super(component);
    }

}

export async function buildDotNetSelectableLayerWithObjectIdsFieldsIndex(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectableLayerWithObjectIdsFieldsIndexGenerated } =
        await import('./selectableLayerWithObjectIdsFieldsIndex.gb');
    return await buildDotNetSelectableLayerWithObjectIdsFieldsIndexGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectableLayerWithObjectIdsFieldsIndex(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectableLayerWithObjectIdsFieldsIndexGenerated } =
        await import('./selectableLayerWithObjectIdsFieldsIndex.gb');
    return await buildJsSelectableLayerWithObjectIdsFieldsIndexGenerated(dotNetObject, layerId, viewId);
}
