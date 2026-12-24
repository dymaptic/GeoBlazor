import { buildDotNetColumnTemplateBasePropertiesGenerated } from './columnTemplateBaseProperties.gb';

export function buildDotNetColumnTemplateBaseProperties(jsObject: any): any {
    return buildDotNetColumnTemplateBasePropertiesGenerated(jsObject);
}

export async function buildJsColumnTemplateBaseProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsColumnTemplateBasePropertiesGenerated } = await import('./columnTemplateBaseProperties.gb');
    return await buildJsColumnTemplateBasePropertiesGenerated(dotNetObject, layerId, viewId);
}
