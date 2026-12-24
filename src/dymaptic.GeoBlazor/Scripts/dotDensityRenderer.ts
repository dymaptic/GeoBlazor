import DotDensityRendererGenerated from './dotDensityRenderer.gb';
// override generated code in this file
import type DotDensityRenderer from '@arcgis/core/renderers/DotDensityRenderer';

export async function buildDotNetDotDensityRenderer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDotDensityRendererGenerated } = await import('./dotDensityRenderer.gb');
    return await buildDotNetDotDensityRendererGenerated(jsObject, layerId, viewId);
}

export async function buildJsDotDensityRenderer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDotDensityRendererGenerated } = await import('./dotDensityRenderer.gb');
    return await buildJsDotDensityRendererGenerated(dotNetObject, layerId, viewId);
}

export default class DotDensityRendererWrapper extends DotDensityRendererGenerated {

    constructor(component: DotDensityRenderer) {
        super(component);
    }
    
}
