import type { EsriPromise } from '@arcgis/core/core/Promise';
import EsriPromiseGenerated from './esriPromise.gb';

export async function buildDotNetEsriPromise(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEsriPromiseGenerated } = await import('./esriPromise.gb');
    return await buildDotNetEsriPromiseGenerated(jsObject, layerId, viewId);
}

export async function buildJsEsriPromise(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEsriPromiseGenerated } = await import('./esriPromise.gb');
    return await buildJsEsriPromiseGenerated(dotNetObject, layerId, viewId);
}

export default class EsriPromiseWrapper extends EsriPromiseGenerated {

    constructor(component: EsriPromise) {
        super(component);
    }

}
