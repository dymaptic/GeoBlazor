import { buildDotNetArcGISImageServicePropertiesGenerated } from './arcGISImageServiceProperties.gb';

export function buildDotNetArcGISImageServiceProperties(jsObject: any): any {
    return buildDotNetArcGISImageServicePropertiesGenerated(jsObject);
}

export async function buildJsArcGISImageServiceProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsArcGISImageServicePropertiesGenerated } = await import('./arcGISImageServiceProperties.gb');
    return await buildJsArcGISImageServicePropertiesGenerated(dotNetObject, layerId, viewId);
}
