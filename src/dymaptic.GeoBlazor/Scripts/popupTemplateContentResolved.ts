import { buildDotNetPopupTemplateContentResolvedGenerated } from './popupTemplateContentResolved.gb';
export function buildDotNetPopupTemplateContentResolved(jsObject: any): any {
    return buildDotNetPopupTemplateContentResolvedGenerated(jsObject);
}

export async function buildJsPopupTemplateContentResolved(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPopupTemplateContentResolvedGenerated } = await import('./popupTemplateContentResolved.gb');
    return await buildJsPopupTemplateContentResolvedGenerated(dotNetObject, layerId, viewId);
}
