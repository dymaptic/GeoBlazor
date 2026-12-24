// override generated code in this file
import VideoWidgetGenerated from './videoWidget.gb';
import type { ArcgisVideo } from '@arcgis/map-components/dist/components/arcgis-video';

export default class VideoWidgetWrapper extends VideoWidgetGenerated {

    constructor(widget: ArcgisVideo) {
        super(widget);
    }
    
}

export async function buildDotNetVideoWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVideoWidgetGenerated } = await import('./videoWidget.gb');
    return await buildDotNetVideoWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsVideoWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVideoWidgetGenerated } = await import('./videoWidget.gb');
    return await buildJsVideoWidgetGenerated(dotNetObject, layerId, viewId);
}
