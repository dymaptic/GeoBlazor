// override generated code in this file
import HistogramRangeSliderWidgetGenerated from './histogramRangeSliderWidget.gb';
import type { ArcgisHistogramRangeSlider } from '@arcgis/map-components/dist/components/arcgis-histogram-range-slider';

export default class HistogramRangeSliderWidgetWrapper extends HistogramRangeSliderWidgetGenerated {

    constructor(widget: ArcgisHistogramRangeSlider) {
        super(widget);
    }

}

export async function buildDotNetHistogramRangeSliderWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetHistogramRangeSliderWidgetGenerated } = await import('./histogramRangeSliderWidget.gb');
    return await buildDotNetHistogramRangeSliderWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsHistogramRangeSliderWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsHistogramRangeSliderWidgetGenerated } = await import('./histogramRangeSliderWidget.gb');
    return await buildJsHistogramRangeSliderWidgetGenerated(dotNetObject, layerId, viewId);
}
