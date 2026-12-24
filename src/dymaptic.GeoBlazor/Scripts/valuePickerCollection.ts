import type ValuePickerCollection from '@arcgis/core/widgets/ValuePicker/ValuePickerCollection';
import ValuePickerCollectionGenerated from './valuePickerCollection.gb';
export async function buildDotNetValuePickerCollection(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetValuePickerCollectionGenerated } = await import('./valuePickerCollection.gb');
    return await buildDotNetValuePickerCollectionGenerated(jsObject, layerId, viewId);
}

export async function buildJsValuePickerCollection(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsValuePickerCollectionGenerated } = await import('./valuePickerCollection.gb');
    return await buildJsValuePickerCollectionGenerated(dotNetObject, layerId, viewId);
}

export default class ValuePickerCollectionWrapper extends ValuePickerCollectionGenerated {

    constructor(component: ValuePickerCollection) {
        super(component);
    }

}
