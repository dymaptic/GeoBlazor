// override generated code in this file
import RouteLayerGenerated from './routeLayer.gb';
import type RouteLayer from '@arcgis/core/layers/RouteLayer';

export default class RouteLayerWrapper extends RouteLayerGenerated {

    constructor(layer: RouteLayer) {
        super(layer);
    }

}

export async function buildDotNetRouteLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteLayerGenerated } = await import('./routeLayer.gb');
    return await buildDotNetRouteLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteLayerGenerated } = await import('./routeLayer.gb');
    return await buildJsRouteLayerGenerated(dotNetObject, layerId, viewId);
}
