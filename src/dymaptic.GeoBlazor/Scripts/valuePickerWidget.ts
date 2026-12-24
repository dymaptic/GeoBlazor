// override generated code in this file
import ValuePickerWidgetGenerated from './valuePickerWidget.gb';
import type { ArcgisValuePicker } from '@arcgis/map-components/dist/components/arcgis-value-picker';

export default class ValuePickerWidgetWrapper extends ValuePickerWidgetGenerated {

    constructor(widget: ArcgisValuePicker) {
        super(widget);
    }
    
}

export async function buildJsValuePickerWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsValuePickerWidgetGenerated } = await import('./valuePickerWidget.gb');
    return await buildJsValuePickerWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetValuePickerWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetValuePickerWidgetGenerated } = await import('./valuePickerWidget.gb');
    return await buildDotNetValuePickerWidgetGenerated(jsObject, layerId, viewId);
}
