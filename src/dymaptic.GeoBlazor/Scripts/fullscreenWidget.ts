// override generated code in this file
import FullscreenWidgetGenerated from './fullscreenWidget.gb';
import type { ArcgisFullscreen } from '@arcgis/map-components/dist/components/arcgis-fullscreen';

export default class FullscreenWidgetWrapper extends FullscreenWidgetGenerated {

    constructor(widget: ArcgisFullscreen) {
        super(widget);
    }
    
}

export async function buildJsFullscreenWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFullscreenWidgetGenerated } = await import('./fullscreenWidget.gb');
    return await buildJsFullscreenWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetFullscreenWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFullscreenWidgetGenerated } = await import('./fullscreenWidget.gb');
    return await buildDotNetFullscreenWidgetGenerated(jsObject, layerId, viewId);
}
