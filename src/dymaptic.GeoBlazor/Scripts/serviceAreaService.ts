// override generated code in this file
import ServiceAreaServiceGenerated from './serviceAreaService.gb';
import * as serviceArea from '@arcgis/core/rest/serviceArea';

export default class ServiceAreaServiceWrapper extends ServiceAreaServiceGenerated {

    constructor(_component?: any) {
        super(serviceArea);
    }

}

export async function buildDotNetServiceAreaService(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetServiceAreaServiceGenerated } = await import('./serviceAreaService.gb');
    return await buildDotNetServiceAreaServiceGenerated(jsObject, layerId, viewId);
}

export async function buildJsServiceAreaService(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsServiceAreaServiceGenerated } = await import('./serviceAreaService.gb');
    return await buildJsServiceAreaServiceGenerated(dotNetObject, layerId, viewId);
}
