import type ValuePickerLabel from '@arcgis/core/widgets/ValuePicker/ValuePickerLabel';
import ValuePickerLabelGenerated from './valuePickerLabel.gb';
export async function buildDotNetValuePickerLabel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetValuePickerLabelGenerated } = await import('./valuePickerLabel.gb');
    return await buildDotNetValuePickerLabelGenerated(jsObject, layerId, viewId);
}

export async function buildJsValuePickerLabel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsValuePickerLabelGenerated } = await import('./valuePickerLabel.gb');
    return await buildJsValuePickerLabelGenerated(dotNetObject, layerId, viewId);
}

export default class ValuePickerLabelWrapper extends ValuePickerLabelGenerated {

    constructor(component: ValuePickerLabel) {
        super(component);
    }

}
