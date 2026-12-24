import HeatmapSliderWidgetGenerated, {
    buildJsHeatmapSliderWidgetGenerated,
    buildDotNetHeatmapSliderWidgetGenerated
} from './heatmapSliderWidget.gb';
import { buildSliderWebComponent, serializeSliderWebComponent } from './sliderWebComponent';

export default class HeatmapSliderWidgetWrapper extends HeatmapSliderWidgetGenerated {
}

export async function buildJsHeatmapSliderWidget(
    dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await buildSliderWebComponent(
        dotNetObject, layerId, viewId, buildJsHeatmapSliderWidgetGenerated);
}

export async function buildDotNetHeatmapSliderWidget(
    jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await serializeSliderWebComponent(
        jsObject, layerId, viewId, buildDotNetHeatmapSliderWidgetGenerated);
}
