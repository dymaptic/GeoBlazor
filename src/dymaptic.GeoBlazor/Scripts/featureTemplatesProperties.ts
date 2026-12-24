import { buildDotNetFeatureTemplatesPropertiesGenerated } from './featureTemplatesProperties.gb';

export function buildDotNetFeatureTemplatesProperties(jsObject: any): any {
    return buildDotNetFeatureTemplatesPropertiesGenerated(jsObject);
}

export async function buildJsFeatureTemplatesProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureTemplatesPropertiesGenerated } = await import('./featureTemplatesProperties.gb');
    return await buildJsFeatureTemplatesPropertiesGenerated(dotNetObject, layerId, viewId);
}
