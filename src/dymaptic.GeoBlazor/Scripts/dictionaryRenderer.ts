import DictionaryRendererGenerated from './dictionaryRenderer.gb';
// override generated code in this file
import type DictionaryRenderer from '@arcgis/core/renderers/DictionaryRenderer';

export async function buildDotNetDictionaryRenderer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDictionaryRendererGenerated } = await import('./dictionaryRenderer.gb');
    return await buildDotNetDictionaryRendererGenerated(jsObject, layerId, viewId);
}

export async function buildJsDictionaryRenderer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDictionaryRendererGenerated } = await import('./dictionaryRenderer.gb');
    return await buildJsDictionaryRendererGenerated(dotNetObject, layerId, viewId);
}

export default class DictionaryRendererWrapper extends DictionaryRendererGenerated {

    constructor(component: DictionaryRenderer) {
        super(component);
    }
    
}
