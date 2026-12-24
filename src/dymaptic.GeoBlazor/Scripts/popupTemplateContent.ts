import { buildDotNetPopupTemplateContentGenerated } from './popupTemplateContent.gb';
export function buildDotNetPopupTemplateContent(jsObject: any): any {
    return buildDotNetPopupTemplateContentGenerated(jsObject);
}

export async function buildJsPopupTemplateContent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPopupTemplateContentGenerated } = await import('./popupTemplateContent.gb');
    return await buildJsPopupTemplateContentGenerated(dotNetObject, layerId, viewId);
}
