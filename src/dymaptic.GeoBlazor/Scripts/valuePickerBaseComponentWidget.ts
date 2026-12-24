// override generated code in this file
import ValuePickerBaseComponentWidgetGenerated from './valuePickerBaseComponentWidget.gb';
import type ValuePickerBaseComponent from '@arcgis/core/widgets/ValuePicker/ValuePickerBaseComponent';

export default class ValuePickerBaseComponentWidgetWrapper extends ValuePickerBaseComponentWidgetGenerated {

    constructor(widget: ValuePickerBaseComponent) {
        super(widget);
    }

}

export async function buildDotNetValuePickerBaseComponentWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetValuePickerBaseComponentWidgetGenerated } = await import('./valuePickerBaseComponentWidget.gb');
    return await buildDotNetValuePickerBaseComponentWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsValuePickerBaseComponentWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsValuePickerBaseComponentWidgetGenerated } = await import('./valuePickerBaseComponentWidget.gb');
    return await buildJsValuePickerBaseComponentWidgetGenerated(dotNetObject, layerId, viewId);
}
