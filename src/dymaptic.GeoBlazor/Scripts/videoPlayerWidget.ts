// override generated code in this file
import VideoPlayerWidgetGenerated from './videoPlayerWidget.gb';
import type { ArcgisVideoPlayer } from '@arcgis/map-components/dist/components/arcgis-video-player';

export default class VideoPlayerWidgetWrapper extends VideoPlayerWidgetGenerated {

    constructor(widget: ArcgisVideoPlayer) {
        super(widget);
    }
    
}

export async function buildJsVideoPlayerWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVideoPlayerWidgetGenerated } = await import('./videoPlayerWidget.gb');
    return await buildJsVideoPlayerWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetVideoPlayerWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVideoPlayerWidgetGenerated } = await import('./videoPlayerWidget.gb');
    return await buildDotNetVideoPlayerWidgetGenerated(jsObject, layerId, viewId);
}
