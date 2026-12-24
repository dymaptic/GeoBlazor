import TrackWidgetGenerated from './trackWidget.gb';
import type { ArcgisTrack } from '@arcgis/map-components/dist/components/arcgis-track';

export default class TrackWidgetWrapper extends TrackWidgetGenerated {

    constructor(widget: ArcgisTrack) {
        super(widget);
    }

    isTracking(): boolean {
        return this.widget.tracking;
    }

    start() {
        this.widget.start();
    }

    stop() {
        this.widget.stop();
    }
}
export async function buildJsTrackWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTrackWidgetGenerated } = await import('./trackWidget.gb');
    return await buildJsTrackWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetTrackWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTrackWidgetGenerated } = await import('./trackWidget.gb');
    return await buildDotNetTrackWidgetGenerated(jsObject, layerId, viewId);
}
