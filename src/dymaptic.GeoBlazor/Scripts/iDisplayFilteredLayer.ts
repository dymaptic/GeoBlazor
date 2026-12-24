import { buildDotNetIDisplayFilteredLayerGenerated } from './iDisplayFilteredLayer.gb';

export function buildDotNetIDisplayFilteredLayer(jsObject: any): any {
    return buildDotNetIDisplayFilteredLayerGenerated(jsObject);
}

export async function buildJsIDisplayFilteredLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIDisplayFilteredLayerGenerated } = await import('./iDisplayFilteredLayer.gb');
    return await buildJsIDisplayFilteredLayerGenerated(dotNetObject, layerId, viewId);
}
