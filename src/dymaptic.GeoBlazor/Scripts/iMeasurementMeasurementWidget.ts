import { buildDotNetIMeasurementMeasurementWidgetGenerated } from './iMeasurementMeasurementWidget.gb';

export function buildDotNetIMeasurementMeasurementWidget(jsObject: any): any {
    return buildDotNetIMeasurementMeasurementWidgetGenerated(jsObject);
}

export async function buildJsIMeasurementMeasurementWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIMeasurementMeasurementWidgetGenerated } = await import('./iMeasurementMeasurementWidget.gb');
    return await buildJsIMeasurementMeasurementWidgetGenerated(dotNetObject, layerId, viewId);
}
