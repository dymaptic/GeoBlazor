import VideoViewGenerated from './videoView.gb';
import type VideoView from '@arcgis/core/views/VideoView';

export async function buildDotNetVideoView(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetVideoViewGenerated } = await import('./videoView.gb');
    return await buildDotNetVideoViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsVideoView(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsVideoViewGenerated } = await import('./videoView.gb');
    return await buildJsVideoViewGenerated(dotNetObject, layerId, viewId);
}

export default class VideoViewWrapper extends VideoViewGenerated {

    constructor(component: VideoView) {
        super(component);
    }
    
}
