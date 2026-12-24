// override generated code in this file
import MeasurementContentWidgetGenerated from './measurementContentWidget.gb';
import type { MeasurementContentWidget } from '@arcgis/map-components/dist/components/arcgis-measurement-content';

export default class MeasurementContentWidgetWrapper extends MeasurementContentWidgetGenerated {

    constructor(widget: MeasurementContentWidget) {
        super(widget);
    }
    
}

export async function buildDotNetMeasurementContentWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMeasurementContentWidgetGenerated } = await import('./measurementContentWidget.gb');
    return await buildDotNetMeasurementContentWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsMeasurementContentWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMeasurementContentWidgetGenerated } = await import('./measurementContentWidget.gb');
    return await buildJsMeasurementContentWidgetGenerated(dotNetObject, layerId, viewId);
}
