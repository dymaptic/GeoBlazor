import ColorSizeSliderWidgetGenerated, {
    buildJsColorSizeSliderWidgetGenerated,
    buildDotNetColorSizeSliderWidgetGenerated
} from './colorSizeSliderWidget.gb';
import { buildSliderWebComponent, serializeSliderWebComponent } from './sliderWebComponent';

export default class ColorSizeSliderWidgetWrapper extends ColorSizeSliderWidgetGenerated {
}

export async function buildJsColorSizeSliderWidget(
    dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await buildSliderWebComponent(
        dotNetObject, layerId, viewId, buildJsColorSizeSliderWidgetGenerated);
}

export async function buildDotNetColorSizeSliderWidget(
    jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await serializeSliderWebComponent(
        jsObject, layerId, viewId, buildDotNetColorSizeSliderWidgetGenerated);
}
