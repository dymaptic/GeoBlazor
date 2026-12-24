// override generated code in this file
import AreaMeasurement3DWidgetGenerated from './areaMeasurement3DWidget.gb';
import type { ArcgisAreaMeasurement3d } from '@arcgis/map-components/dist/components/arcgis-area-measurement-3d';

export default class AreaMeasurement3DWidgetWrapper extends AreaMeasurement3DWidgetGenerated {

    constructor(widget: ArcgisAreaMeasurement3d) {
        super(widget);
    }
    
}

export async function buildJsAreaMeasurement3DWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAreaMeasurement3DWidgetGenerated } = await import('./areaMeasurement3DWidget.gb');
    return await buildJsAreaMeasurement3DWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetAreaMeasurement3DWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAreaMeasurement3DWidgetGenerated } = await import('./areaMeasurement3DWidget.gb');
    return await buildDotNetAreaMeasurement3DWidgetGenerated(jsObject, layerId, viewId);
}
