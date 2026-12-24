// override generated code in this file
import SnappingControlsWidgetGenerated from './snappingControlsWidget.gb';
import type { ArcgisSnappingControls } from '@arcgis/map-components/dist/components/arcgis-snapping-controls';

export default class SnappingControlsWidgetWrapper extends SnappingControlsWidgetGenerated {

    constructor(widget: ArcgisSnappingControls) {
        super(widget);
    }
    
}

export async function buildJsSnappingControlsWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSnappingControlsWidgetGenerated } = await import('./snappingControlsWidget.gb');
    return await buildJsSnappingControlsWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetSnappingControlsWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSnappingControlsWidgetGenerated } = await import('./snappingControlsWidget.gb');
    return await buildDotNetSnappingControlsWidgetGenerated(jsObject, layerId, viewId);
}
