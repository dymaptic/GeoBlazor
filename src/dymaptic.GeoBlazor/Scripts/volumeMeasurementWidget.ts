// override generated code in this file
import VolumeMeasurementWidgetGenerated from './volumeMeasurementWidget.gb';
import type { ArcgisVolumeMeasurement } from '@arcgis/map-components/dist/components/arcgis-volume-measurement';

export default class VolumeMeasurementWidgetWrapper extends VolumeMeasurementWidgetGenerated {

    constructor(widget: ArcgisVolumeMeasurement) {
        super(widget);
    }

}

export async function buildDotNetVolumeMeasurementWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVolumeMeasurementWidgetGenerated } = await import('./volumeMeasurementWidget.gb');
    return await buildDotNetVolumeMeasurementWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsVolumeMeasurementWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVolumeMeasurementWidgetGenerated } = await import('./volumeMeasurementWidget.gb');
    return await buildJsVolumeMeasurementWidgetGenerated(dotNetObject, layerId, viewId);
}
