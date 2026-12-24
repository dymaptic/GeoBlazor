import type ValuePickerSlider from '@arcgis/core/widgets/ValuePicker/ValuePickerSlider';
import ValuePickerSliderGenerated from './valuePickerSlider.gb';
export async function buildDotNetValuePickerSlider(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetValuePickerSliderGenerated } = await import('./valuePickerSlider.gb');
    return await buildDotNetValuePickerSliderGenerated(jsObject, layerId, viewId);
}

export async function buildJsValuePickerSlider(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsValuePickerSliderGenerated } = await import('./valuePickerSlider.gb');
    return await buildJsValuePickerSliderGenerated(dotNetObject, layerId, viewId);
}

export default class ValuePickerSliderWrapper extends ValuePickerSliderGenerated {

    constructor(component: ValuePickerSlider) {
        super(component);
    }

}
