import { buildDotNetDynamicDataLayerPropertiesGenerated } from './dynamicDataLayerProperties.gb';

export function buildDotNetDynamicDataLayerProperties(jsObject: any): any {
    return buildDotNetDynamicDataLayerPropertiesGenerated(jsObject);
}

export async function buildJsDynamicDataLayerProperties(dotNetObject: any, viewId: string | null): Promise<any> {
    const { buildJsDynamicDataLayerPropertiesGenerated } = await import('./dynamicDataLayerProperties.gb');
    return await buildJsDynamicDataLayerPropertiesGenerated(dotNetObject, viewId);
}
