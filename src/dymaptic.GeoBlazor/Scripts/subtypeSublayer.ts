// override generated code in this file
import SubtypeSublayerGenerated from './subtypeSublayer.gb';
import type SubtypeSublayer from '@arcgis/core/layers/support/SubtypeSublayer';

export default class SubtypeSublayerWrapper extends SubtypeSublayerGenerated {

    constructor(component: SubtypeSublayer) {
        super(component);
    }

}

export async function buildDotNetSubtypeSublayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSubtypeSublayerGenerated } = await import('./subtypeSublayer.gb');
    return await buildDotNetSubtypeSublayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsSubtypeSublayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSubtypeSublayerGenerated } = await import('./subtypeSublayer.gb');
    return await buildJsSubtypeSublayerGenerated(dotNetObject, layerId, viewId);
}
