import RouteServiceGenerated from './routeService.gb';
// override generated code in this file
import * as route from '@arcgis/core/rest/route';

export async function buildJsRouteService(
    _dotNetObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // not used
}     

export async function buildDotNetRouteService(
    _jsObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // not used
}

export default class RouteServiceWrapper extends RouteServiceGenerated {

    constructor(_component?: any) {
        super(route);
    }
    
}
