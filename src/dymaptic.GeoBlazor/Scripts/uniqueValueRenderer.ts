import UniqueValueRendererGenerated from './uniqueValueRenderer.gb';
// override generated code in this file
import type UniqueValueRenderer from '@arcgis/core/renderers/UniqueValueRenderer';

export async function buildJsUniqueValueRenderer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsUniqueValueRendererGenerated} = await import('./uniqueValueRenderer.gb');
    return await buildJsUniqueValueRendererGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetUniqueValueRenderer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetUniqueValueRendererGenerated} = await import('./uniqueValueRenderer.gb');
    return await buildDotNetUniqueValueRendererGenerated(jsObject, layerId, viewId);
}

export default class UniqueValueRendererWrapper extends UniqueValueRendererGenerated {

    constructor(component: UniqueValueRenderer) {
        super(component);
    }
    
}
