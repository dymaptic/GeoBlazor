// override generated code in this file
import KnowledgeGraphSublayerGenerated from './knowledgeGraphSublayer.gb';
import type KnowledgeGraphSublayer from '@arcgis/core/layers/knowledgeGraph/KnowledgeGraphSublayer';

export default class KnowledgeGraphSublayerWrapper extends KnowledgeGraphSublayerGenerated {

    constructor(component: KnowledgeGraphSublayer) {
        super(component);
    }

}

export async function buildDotNetKnowledgeGraphSublayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetKnowledgeGraphSublayerGenerated } = await import('./knowledgeGraphSublayer.gb');
    return await buildDotNetKnowledgeGraphSublayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsKnowledgeGraphSublayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsKnowledgeGraphSublayerGenerated } = await import('./knowledgeGraphSublayer.gb');
    return await buildJsKnowledgeGraphSublayerGenerated(dotNetObject, layerId, viewId);
}
