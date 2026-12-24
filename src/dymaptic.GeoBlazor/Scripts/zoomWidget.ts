// override generated code in this file
import ZoomWidgetGenerated from './zoomWidget.gb';
import type { ArcgisZoom } from '@arcgis/map-components/dist/components/arcgis-zoom';

export default class ZoomWidgetWrapper extends ZoomWidgetGenerated {

    constructor(widget: ArcgisZoom) {
        super(widget);
    }

}

export async function buildJsZoomWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsZoomWidgetGenerated} = await import('./zoomWidget.gb');
    return await buildJsZoomWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetZoomWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetZoomWidgetGenerated} = await import('./zoomWidget.gb');
    return await buildDotNetZoomWidgetGenerated(jsObject, layerId, viewId);
}
