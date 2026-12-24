// override generated code in this file
import GridControlsWidgetGenerated from './gridControlsWidget.gb';
import type { ArcgisGridControls } from '@arcgis/map-components/dist/components/arcgis-grid-controls';

export default class GridControlsWidgetWrapper extends GridControlsWidgetGenerated {

    constructor(widget: ArcgisGridControls) {
        super(widget);
    }
    
}

export async function buildJsGridControlsWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGridControlsWidgetGenerated } = await import('./gridControlsWidget.gb');
    return await buildJsGridControlsWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetGridControlsWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGridControlsWidgetGenerated } = await import('./gridControlsWidget.gb');
    return await buildDotNetGridControlsWidgetGenerated(jsObject, layerId, viewId);
}
