import VideoElementGenerated from './videoElement.gb';
// override generated code in this file
import type VideoElement from '@arcgis/core/layers/support/VideoElement';

export async function buildJsVideoElement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVideoElementGenerated } = await import('./videoElement.gb');
    return await buildJsVideoElementGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetVideoElement(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVideoElementGenerated } = await import('./videoElement.gb');
    return await buildDotNetVideoElementGenerated(jsObject, layerId, viewId);
}

export default class VideoElementWrapper extends VideoElementGenerated {

    constructor(component: VideoElement) {
        super(component);
    }

}
