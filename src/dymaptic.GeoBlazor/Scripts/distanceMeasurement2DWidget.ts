import DistanceMeasurement2DWidgetGenerated from './distanceMeasurement2DWidget.gb';
import type { ArcgisDistanceMeasurement2d } from '@arcgis/map-components/dist/components/arcgis-distance-measurement-2d';

export default class DistanceMeasurement2DWidgetWrapper extends DistanceMeasurement2DWidgetGenerated {

    constructor(widget: ArcgisDistanceMeasurement2d) {
        super(widget);
    }

}

export async function buildJsDistanceMeasurement2DWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsDistanceMeasurement2DWidgetGenerated} = await import('./distanceMeasurement2DWidget.gb');
    return await buildJsDistanceMeasurement2DWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetDistanceMeasurement2DWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetDistanceMeasurement2DWidgetGenerated} = await import('./distanceMeasurement2DWidget.gb');
    return await buildDotNetDistanceMeasurement2DWidgetGenerated(jsObject, layerId, viewId);
}
