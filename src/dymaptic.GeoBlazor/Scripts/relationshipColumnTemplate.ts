import { buildDotNetRelationshipColumnTemplateGenerated } from './relationshipColumnTemplate.gb';
export function buildDotNetRelationshipColumnTemplate(jsObject: any): any {
    return buildDotNetRelationshipColumnTemplateGenerated(jsObject);
}

export async function buildJsRelationshipColumnTemplate(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRelationshipColumnTemplateGenerated } = await import('./relationshipColumnTemplate.gb');
    return await buildJsRelationshipColumnTemplateGenerated(dotNetObject, layerId, viewId);
}
