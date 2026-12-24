import { buildDotNetPopupTemplatePropertiesGenerated } from './popupTemplateProperties.gb';

export function buildDotNetPopupTemplateProperties(jsObject: any): any {
    return buildDotNetPopupTemplatePropertiesGenerated(jsObject);
}

export async function buildJsPopupTemplateProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPopupTemplatePropertiesGenerated } = await import('./popupTemplateProperties.gb');
    return await buildJsPopupTemplatePropertiesGenerated(dotNetObject, layerId, viewId);
}
