import { buildDotNetFeatureTemplatesViewModelPropertiesGenerated } from './featureTemplatesViewModelProperties.gb';

export function buildDotNetFeatureTemplatesViewModelProperties(jsObject: any): any {
    return buildDotNetFeatureTemplatesViewModelPropertiesGenerated(jsObject);
}

export async function buildJsFeatureTemplatesViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureTemplatesViewModelPropertiesGenerated } =
        await import('./featureTemplatesViewModelProperties.gb');
    return await buildJsFeatureTemplatesViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
