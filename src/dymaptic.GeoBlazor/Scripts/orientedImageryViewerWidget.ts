// override generated code in this file
import OrientedImageryViewerWidgetGenerated from './orientedImageryViewerWidget.gb';
import type { ArcgisOrientedImageryViewer } from '@arcgis/map-components/dist/components/arcgis-oriented-imagery-viewer';

export default class OrientedImageryViewerWidgetWrapper extends OrientedImageryViewerWidgetGenerated {

    constructor(widget: ArcgisOrientedImageryViewer) {
        super(widget);
    }
    
}

export async function buildJsOrientedImageryViewerWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOrientedImageryViewerWidgetGenerated } = await import('./orientedImageryViewerWidget.gb');
    return await buildJsOrientedImageryViewerWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetOrientedImageryViewerWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOrientedImageryViewerWidgetGenerated } = await import('./orientedImageryViewerWidget.gb');
    return await buildDotNetOrientedImageryViewerWidgetGenerated(jsObject, layerId, viewId);
}
