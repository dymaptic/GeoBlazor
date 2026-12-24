import SizeSliderWidgetGenerated, {
    buildJsSizeSliderWidgetGenerated,
    buildDotNetSizeSliderWidgetGenerated
} from './sizeSliderWidget.gb';
import { buildSliderWebComponent, serializeSliderWebComponent } from './sliderWebComponent';

export default class SizeSliderWidgetWrapper extends SizeSliderWidgetGenerated {
}

export async function buildJsSizeSliderWidget(
    dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await buildSliderWebComponent(
        dotNetObject, layerId, viewId, buildJsSizeSliderWidgetGenerated);
}

export async function buildDotNetSizeSliderWidget(
    jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await serializeSliderWebComponent(
        jsObject, layerId, viewId, buildDotNetSizeSliderWidgetGenerated);
}
