import { buildDotNetColumnTemplateGenerated } from './columnTemplate.gb';
export function buildDotNetColumnTemplate(jsObject: any): any {
    return buildDotNetColumnTemplateGenerated(jsObject);
}

export async function buildJsColumnTemplate(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsColumnTemplateGenerated } = await import('./columnTemplate.gb');
    return await buildJsColumnTemplateGenerated(dotNetObject, layerId, viewId);
}
