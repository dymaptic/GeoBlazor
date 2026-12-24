// override generated code in this file
import KnowledgeGraphSublayerViewGenerated from './knowledgeGraphSublayerView.gb';
import type KnowledgeGraphSublayerView from '@arcgis/core/views/layers/KnowledgeGraphSublayerView';

export default class KnowledgeGraphSublayerViewWrapper extends KnowledgeGraphSublayerViewGenerated {

    constructor(component: KnowledgeGraphSublayerView) {
        super(component);
    }

}

export async function buildDotNetKnowledgeGraphSublayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetKnowledgeGraphSublayerViewGenerated } = await import('./knowledgeGraphSublayerView.gb');
    return await buildDotNetKnowledgeGraphSublayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsKnowledgeGraphSublayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsKnowledgeGraphSublayerViewGenerated } = await import('./knowledgeGraphSublayerView.gb');
    return await buildJsKnowledgeGraphSublayerViewGenerated(dotNetObject, layerId, viewId);
}
