// override generated code in this file
import ValuePickerLegacyWidgetGenerated from './valuePickerLegacyWidget.gb';
import type { ArcgisValuePickerLegacy } from '@arcgis/map-components/dist/components/arcgis-value-picker-legacy';

export default class ValuePickerLegacyWidgetWrapper extends ValuePickerLegacyWidgetGenerated {

    constructor(widget: ArcgisValuePickerLegacy) {
        super(widget);
    }

}

export async function buildDotNetValuePickerLegacyWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetValuePickerLegacyWidgetGenerated } = await import('./valuePickerLegacyWidget.gb');
    return await buildDotNetValuePickerLegacyWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsValuePickerLegacyWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsValuePickerLegacyWidgetGenerated } = await import('./valuePickerLegacyWidget.gb');
    return await buildJsValuePickerLegacyWidgetGenerated(dotNetObject, layerId, viewId);
}
