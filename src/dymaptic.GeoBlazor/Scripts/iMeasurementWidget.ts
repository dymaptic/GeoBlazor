import { buildDotNetIMeasurementWidgetGenerated } from './iMeasurementWidget.gb';

export function buildDotNetIMeasurementWidget(jsObject: any): any {
    return buildDotNetIMeasurementWidgetGenerated(jsObject);
}

export async function buildJsIMeasurementWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIMeasurementWidgetGenerated } = await import('./iMeasurementWidget.gb');
    return await buildJsIMeasurementWidgetGenerated(dotNetObject, layerId, viewId);
}
