import { buildDotNetAttachmentsColumnTemplateGenerated } from './attachmentsColumnTemplate.gb';
export function buildDotNetAttachmentsColumnTemplate(jsObject: any): any {
    return buildDotNetAttachmentsColumnTemplateGenerated(jsObject);
}

export async function buildJsAttachmentsColumnTemplate(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAttachmentsColumnTemplateGenerated } = await import('./attachmentsColumnTemplate.gb');
    return await buildJsAttachmentsColumnTemplateGenerated(dotNetObject, layerId, viewId);
}
