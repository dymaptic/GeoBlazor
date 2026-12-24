// override generated code in this file
import SceneLayerGenerated from './sceneLayer.gb';
import type SceneLayer from '@arcgis/core/layers/SceneLayer';

export default class SceneLayerWrapper extends SceneLayerGenerated {

    constructor(layer: SceneLayer) {
        super(layer);
    }

}

export async function buildDotNetSceneLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSceneLayerGenerated } = await import('./sceneLayer.gb');
    return await buildDotNetSceneLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsSceneLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSceneLayerGenerated } = await import('./sceneLayer.gb');
    return await buildJsSceneLayerGenerated(dotNetObject, layerId, viewId);
}
