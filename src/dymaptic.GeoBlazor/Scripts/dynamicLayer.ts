import { buildDotNetDynamicLayerGenerated } from './dynamicLayer.gb';
export function buildDotNetDynamicLayer(jsObject: any): any {
    return buildDotNetDynamicLayerGenerated(jsObject);
}

export async function buildJsDynamicLayer(dotNetObject: any, viewId: string | null): Promise<any> {
    const { buildJsDynamicLayerGenerated } = await import('./dynamicLayer.gb');
    return await buildJsDynamicLayerGenerated(dotNetObject, viewId);
}
