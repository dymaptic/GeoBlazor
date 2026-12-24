// override generated code in this file
import SliderWidgetGenerated from './sliderWidget.gb';
// The element ships in @arcgis/common-components, not in @arcgis/map-components, and the module exports
// `ArcgisSlider` rather than a `Slider`.
import type { ArcgisSlider } from '@arcgis/common-components/dist/components/arcgis-slider';

export default class SliderWidgetWrapper extends SliderWidgetGenerated {

    constructor(widget: ArcgisSlider) {
        super(widget);
    }
    
}

export async function buildDotNetSliderWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSliderWidgetGenerated } = await import('./sliderWidget.gb');
    return await buildDotNetSliderWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsSliderWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSliderWidgetGenerated } = await import('./sliderWidget.gb');
    return await buildJsSliderWidgetGenerated(dotNetObject, layerId, viewId);
}
