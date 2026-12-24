import ImageElementGenerated from './imageElement.gb';
// override generated code in this file
import type ImageElement from '@arcgis/core/layers/support/ImageElement';

export async function buildJsImageElement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsImageElementGenerated } = await import('./imageElement.gb');
    return await buildJsImageElementGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetImageElement(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetImageElementGenerated } = await import('./imageElement.gb');
    return await buildDotNetImageElementGenerated(jsObject, layerId, viewId);
}

export default class ImageElementWrapper extends ImageElementGenerated {

    constructor(component: ImageElement) {
        super(component);
    }

}
