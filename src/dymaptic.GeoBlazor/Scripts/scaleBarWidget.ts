import type { ArcgisScaleBar } from '@arcgis/map-components/dist/components/arcgis-scale-bar';
import ScaleBarWidgetGenerated from './scaleBarWidget.gb';

export default class ScaleBarWidgetWrapper extends ScaleBarWidgetGenerated {

    constructor(widget: ArcgisScaleBar) {
        super(widget);
    }

}

export async function buildJsScaleBarWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsScaleBarWidgetGenerated} = await import('./scaleBarWidget.gb');
    return await buildJsScaleBarWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetScaleBarWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetScaleBarWidgetGenerated} = await import('./scaleBarWidget.gb');
    return await buildDotNetScaleBarWidgetGenerated(jsObject, layerId, viewId);
}
