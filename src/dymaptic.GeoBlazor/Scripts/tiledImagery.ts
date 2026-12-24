// override generated code in this file
import TiledImageryGenerated from './tiledImagery.gb';
import type { TiledImagery } from '@arcgis/core/layers/mixins/TiledImagery';

export default class TiledImageryWrapper extends TiledImageryGenerated {

    constructor(component: TiledImagery) {
        super(component);
    }

}

export async function buildDotNetTiledImagery(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTiledImageryGenerated } = await import('./tiledImagery.gb');
    return await buildDotNetTiledImageryGenerated(jsObject, layerId, viewId);
}

export async function buildJsTiledImagery(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTiledImageryGenerated } = await import('./tiledImagery.gb');
    return await buildJsTiledImageryGenerated(dotNetObject, layerId, viewId);
}
