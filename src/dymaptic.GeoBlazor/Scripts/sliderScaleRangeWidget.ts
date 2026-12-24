// override generated code in this file
import SliderScaleRangeWidgetGenerated from './sliderScaleRangeWidget.gb';
import type { ArcgisSliderScaleRange } from '@arcgis/map-components/dist/components/arcgis-slider-scale-range';

export default class SliderScaleRangeWidgetWrapper extends SliderScaleRangeWidgetGenerated {

    constructor(widget: ArcgisSliderScaleRange) {
        super(widget);
    }

}

export async function buildDotNetSliderScaleRangeWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSliderScaleRangeWidgetGenerated } = await import('./sliderScaleRangeWidget.gb');
    return await buildDotNetSliderScaleRangeWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsSliderScaleRangeWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSliderScaleRangeWidgetGenerated } = await import('./sliderScaleRangeWidget.gb');
    return await buildJsSliderScaleRangeWidgetGenerated(dotNetObject, layerId, viewId);
}
