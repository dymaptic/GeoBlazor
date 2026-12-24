// override generated code in this file
import SceneGenerated from './scene.gb';
import type { ArcgisScene } from '@arcgis/map-components/dist/components/arcgis-scene';
import { replaceMapBasemap, replaceMapGround } from './geoBlazor';

export default class SceneWrapper extends SceneGenerated {

    constructor(component: ArcgisScene) {
        super(component);
    }

    async setBasemap(value: any): Promise<void> {
        await replaceMapBasemap(this, value);
    }

    async setGround(value: any): Promise<void> {
        await replaceMapGround(this, value);
    }

}

export async function buildDotNetScene(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetSceneGenerated } = await import('./scene.gb');
    return await buildDotNetSceneGenerated(jsObject, layerId, viewId);
}

export async function buildJsScene(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsSceneGenerated } = await import('./scene.gb');
    return await buildJsSceneGenerated(dotNetObject, layerId, viewId);
}
