import type LocalMediaElementSource from '@arcgis/core/layers/support/LocalMediaElementSource';
import LocalMediaElementSourceGenerated from './localMediaElementSource.gb';

export async function buildDotNetLocalMediaElementSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLocalMediaElementSourceGenerated } = await import('./localMediaElementSource.gb');
    return await buildDotNetLocalMediaElementSourceGenerated(jsObject, layerId, viewId);
}

export async function buildJsLocalMediaElementSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLocalMediaElementSourceGenerated } = await import('./localMediaElementSource.gb');
    return await buildJsLocalMediaElementSourceGenerated(dotNetObject, layerId, viewId);
}

export default class LocalMediaElementSourceWrapper extends LocalMediaElementSourceGenerated {

    constructor(component: LocalMediaElementSource) {
        super(component);
    }

}
