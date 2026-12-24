// override generated code in this file
import KnowledgeGraphLayerGenerated from './knowledgeGraphLayer.gb';
import type KnowledgeGraphLayer from '@arcgis/core/layers/KnowledgeGraphLayer';

export default class KnowledgeGraphLayerWrapper extends KnowledgeGraphLayerGenerated {

    constructor(layer: KnowledgeGraphLayer) {
        super(layer);
    }

}

export async function buildDotNetKnowledgeGraphLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetKnowledgeGraphLayerGenerated } = await import('./knowledgeGraphLayer.gb');
    return await buildDotNetKnowledgeGraphLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsKnowledgeGraphLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsKnowledgeGraphLayerGenerated } = await import('./knowledgeGraphLayer.gb');
    return await buildJsKnowledgeGraphLayerGenerated(dotNetObject, layerId, viewId);
}
