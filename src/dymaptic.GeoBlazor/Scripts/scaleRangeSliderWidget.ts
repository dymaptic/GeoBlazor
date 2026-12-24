// override generated code in this file
import ScaleRangeSliderWidgetGenerated from './scaleRangeSliderWidget.gb';
import type { ArcgisScaleRangeSlider } from '@arcgis/map-components/dist/components/arcgis-scale-range-slider';

export default class ScaleRangeSliderWidgetWrapper extends ScaleRangeSliderWidgetGenerated {

    constructor(widget: ArcgisScaleRangeSlider) {
        super(widget);
    }
    
}

export async function buildJsScaleRangeSliderWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsScaleRangeSliderWidgetGenerated } = await import('./scaleRangeSliderWidget.gb');
    return await buildJsScaleRangeSliderWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetScaleRangeSliderWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetScaleRangeSliderWidgetGenerated } = await import('./scaleRangeSliderWidget.gb');
    return await buildDotNetScaleRangeSliderWidgetGenerated(jsObject, layerId, viewId);
}
