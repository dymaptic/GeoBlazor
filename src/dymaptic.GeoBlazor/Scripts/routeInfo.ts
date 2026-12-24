// override generated code in this file
import RouteInfoGenerated from './routeInfo.gb';
import type RouteInfo from '@arcgis/core/rest/support/RouteInfo';

export default class RouteInfoWrapper extends RouteInfoGenerated {

    constructor(component: RouteInfo) {
        super(component);
    }

}

export async function buildDotNetRouteInfo(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetRouteInfoGenerated } = await import('./routeInfo.gb');
    return await buildDotNetRouteInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteInfo(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsRouteInfoGenerated } = await import('./routeInfo.gb');
    return await buildJsRouteInfoGenerated(dotNetObject, layerId, viewId);
}
