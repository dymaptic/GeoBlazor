// override generated code in this file
import AreaMeasurement2DWidgetGenerated from './areaMeasurement2DWidget.gb';
import type { ArcgisAreaMeasurement2d } from '@arcgis/map-components/dist/components/arcgis-area-measurement-2d';

export default class AreaMeasurement2DWidgetWrapper extends AreaMeasurement2DWidgetGenerated {

    constructor(widget: ArcgisAreaMeasurement2d) {
        super(widget);
    }
    
}

export async function buildDotNetAreaMeasurement2DWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAreaMeasurement2DWidgetGenerated } = await import('./areaMeasurement2DWidget.gb');
    return await buildDotNetAreaMeasurement2DWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsAreaMeasurement2DWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAreaMeasurement2DWidgetGenerated } = await import('./areaMeasurement2DWidget.gb');
    return await buildJsAreaMeasurement2DWidgetGenerated(dotNetObject, layerId, viewId);
}
