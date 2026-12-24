// override generated code in this file
import EsriPromiseMixinGenerated from './esriPromiseMixin.gb';
import type { EsriPromiseMixin } from '@arcgis/core/core/Promise';

export default class EsriPromiseMixinWrapper extends EsriPromiseMixinGenerated {

    constructor(component: EsriPromiseMixin) {
        super(component);
    }

}

export async function buildDotNetEsriPromiseMixin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEsriPromiseMixinGenerated } = await import('./esriPromiseMixin.gb');
    return await buildDotNetEsriPromiseMixinGenerated(jsObject, layerId, viewId);
}

export async function buildJsEsriPromiseMixin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEsriPromiseMixinGenerated } = await import('./esriPromiseMixin.gb');
    return await buildJsEsriPromiseMixinGenerated(dotNetObject, layerId, viewId);
}
