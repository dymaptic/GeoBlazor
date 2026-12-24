// override generated code in this file
import LoadableMixinGenerated from './loadableMixin.gb';
import type { LoadableMixin } from '@arcgis/core/core/Loadable';

export default class LoadableMixinWrapper extends LoadableMixinGenerated {

    constructor(component: LoadableMixin) {
        super(component);
    }

}

export async function buildDotNetLoadableMixin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLoadableMixinGenerated } = await import('./loadableMixin.gb');
    return await buildDotNetLoadableMixinGenerated(jsObject, layerId, viewId);
}

export async function buildJsLoadableMixin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLoadableMixinGenerated } = await import('./loadableMixin.gb');
    return await buildJsLoadableMixinGenerated(dotNetObject, layerId, viewId);
}
