import { buildDotNetIKnowledgeGraphSublayerGenerated } from './iKnowledgeGraphSublayer.gb';
export function buildDotNetIKnowledgeGraphSublayer(jsObject: any): any {
    return buildDotNetIKnowledgeGraphSublayerGenerated(jsObject);
}

export async function buildJsIKnowledgeGraphSublayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIKnowledgeGraphSublayerGenerated } = await import('./iKnowledgeGraphSublayer.gb');
    return await buildJsIKnowledgeGraphSublayerGenerated(dotNetObject, layerId, viewId);
}
