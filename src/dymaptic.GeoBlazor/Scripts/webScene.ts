// override generated code in this file
import WebSceneGenerated from './webScene.gb';
import type WebScene from '@arcgis/core/WebScene';
import {arcGisObjectRefs, hasValue, replaceMapBasemap, replaceMapGround} from './geoBlazor';

export default class WebSceneWrapper extends WebSceneGenerated {

    constructor(component: WebScene) {
        super(component);
    }

    async setBasemap(value: any): Promise<void> {
        await replaceMapBasemap(this, value);
    }

    async setGround(value: any): Promise<void> {
        await replaceMapGround(this, value);
    }
    
}

export async function buildJsWebScene(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    // return the live instance, a duplicate build would steal its layers away from the rendered scene
    if (hasValue(dotNetObject.id) && arcGisObjectRefs.hasOwnProperty(dotNetObject.id!)) {
        return arcGisObjectRefs[dotNetObject.id!];
    }

    const { buildJsWebSceneGenerated } = await import('./webScene.gb');
    return await buildJsWebSceneGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetWebScene(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetWebSceneGenerated } = await import('./webScene.gb');
    return await buildDotNetWebSceneGenerated(jsObject, layerId, viewId);
}
