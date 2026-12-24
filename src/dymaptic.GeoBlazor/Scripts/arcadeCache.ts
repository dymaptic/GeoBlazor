// override generated code in this file
import ArcadeCacheGenerated from './arcadeCache.gb';
import type {ArcadeCache} from '@arcgis/core/arcade';

export default class ArcadeCacheWrapper extends ArcadeCacheGenerated {

    constructor(component: ArcadeCache) {
        super(component);
    }

}

export async function buildDotNetArcadeCache(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetArcadeCacheGenerated } = await import('./arcadeCache.gb');
    return await buildDotNetArcadeCacheGenerated(jsObject, layerId, viewId);
}

export async function buildJsArcadeCache(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsArcadeCacheGenerated } = await import('./arcadeCache.gb');
    return await buildJsArcadeCacheGenerated(dotNetObject, layerId, viewId);
}
