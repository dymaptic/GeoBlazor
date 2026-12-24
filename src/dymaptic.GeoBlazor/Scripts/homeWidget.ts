// override generated code in this file
import type { ArcgisHome } from '@arcgis/map-components/dist/components/arcgis-home';
import HomeWidgetGenerated from './homeWidget.gb';

export default class HomeWidgetWrapper extends HomeWidgetGenerated {

    constructor(widget: ArcgisHome) {
        super(widget);
    }

}

export async function buildJsHomeWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsHomeWidgetGenerated} = await import('./homeWidget.gb');
    return await buildJsHomeWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetHomeWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetHomeWidgetGenerated} = await import('./homeWidget.gb');
    return await buildDotNetHomeWidgetGenerated(jsObject, layerId, viewId);
}
