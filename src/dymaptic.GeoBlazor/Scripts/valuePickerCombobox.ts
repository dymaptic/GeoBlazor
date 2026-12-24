import type ValuePickerCombobox from '@arcgis/core/widgets/ValuePicker/ValuePickerCombobox';
import ValuePickerComboboxGenerated from './valuePickerCombobox.gb';
export async function buildDotNetValuePickerCombobox(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetValuePickerComboboxGenerated } = await import('./valuePickerCombobox.gb');
    return await buildDotNetValuePickerComboboxGenerated(jsObject, layerId, viewId);
}

export async function buildJsValuePickerCombobox(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsValuePickerComboboxGenerated } = await import('./valuePickerCombobox.gb');
    return await buildJsValuePickerComboboxGenerated(dotNetObject, layerId, viewId);
}

export default class ValuePickerComboboxWrapper extends ValuePickerComboboxGenerated {

    constructor(component: ValuePickerCombobox) {
        super(component);
    }

}
