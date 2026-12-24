import { buildDotNetBaseDynamicLayerGenerated } from './baseDynamicLayer.gb';
// override generated code in this file

export async function buildJsBaseDynamicLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBaseDynamicLayerGenerated } = await import('./baseDynamicLayer.gb');
    return await buildJsBaseDynamicLayerGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetBaseDynamicLayer(jsObject: any): any {
    return buildDotNetBaseDynamicLayerGenerated(jsObject);
}
