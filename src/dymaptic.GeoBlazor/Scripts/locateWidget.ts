// override generated code in this file
import LocateWidgetGenerated from './locateWidget.gb';
import type { ArcgisLocate } from '@arcgis/map-components/dist/components/arcgis-locate';

export default class LocateWidgetWrapper extends LocateWidgetGenerated {

    constructor(widget: ArcgisLocate) {
        super(widget);
    }

}

export async function buildJsLocateWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsLocateWidgetGenerated} = await import('./locateWidget.gb');
    return await buildJsLocateWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetLocateWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLocateWidgetGenerated } = await import('./locateWidget.gb');
    return await buildDotNetLocateWidgetGenerated(jsObject, layerId, viewId);
}
