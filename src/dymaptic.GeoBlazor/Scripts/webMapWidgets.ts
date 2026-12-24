import WebMapWidgetsGenerated from './webMapWidgets.gb';
import type Widgets from '@arcgis/core/webdoc/Widgets';

export async function buildDotNetWebMapWidgets(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWebMapWidgetsGenerated } = await import('./webMapWidgets.gb');
    return await buildDotNetWebMapWidgetsGenerated(jsObject, layerId, viewId);
}

export async function buildJsWebMapWidgets(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWebMapWidgetsGenerated } = await import('./webMapWidgets.gb');
    return await buildJsWebMapWidgetsGenerated(dotNetObject, layerId, viewId);
}

export default class WebMapWidgetsWrapper extends WebMapWidgetsGenerated {

    constructor(component: Widgets) {
        super(component);
    }
    
}
