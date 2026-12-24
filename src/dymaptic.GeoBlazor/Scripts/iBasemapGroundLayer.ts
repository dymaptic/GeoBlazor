import { buildDotNetIBasemapGroundLayerGenerated } from './iBasemapGroundLayer.gb';

export function buildDotNetIBasemapGroundLayer(jsObject: any): any {
    return buildDotNetIBasemapGroundLayerGenerated(jsObject);
}

export async function buildJsIBasemapGroundLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIBasemapGroundLayerGenerated } = await import('./iBasemapGroundLayer.gb');
    return await buildJsIBasemapGroundLayerGenerated(dotNetObject, layerId, viewId);
}
