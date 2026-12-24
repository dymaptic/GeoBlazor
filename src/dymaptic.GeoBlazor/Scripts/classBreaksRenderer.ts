// override generated code in this file
import ClassBreaksRendererGenerated from './classBreaksRenderer.gb';
import type ClassBreaksRenderer from '@arcgis/core/renderers/ClassBreaksRenderer';

export default class ClassBreaksRendererWrapper extends ClassBreaksRendererGenerated {

    constructor(component: ClassBreaksRenderer) {
        super(component);
    }

}

export async function buildDotNetClassBreaksRenderer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClassBreaksRendererGenerated } = await import('./classBreaksRenderer.gb');
    return await buildDotNetClassBreaksRendererGenerated(jsObject, layerId, viewId);
}

export async function buildJsClassBreaksRenderer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClassBreaksRendererGenerated } = await import('./classBreaksRenderer.gb');
    return await buildJsClassBreaksRendererGenerated(dotNetObject, layerId, viewId);
}
