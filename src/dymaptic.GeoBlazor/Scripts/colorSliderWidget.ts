import ColorSliderWidgetGenerated, {
    buildJsColorSliderWidgetGenerated,
    buildDotNetColorSliderWidgetGenerated
} from './colorSliderWidget.gb';
import { buildSliderWebComponent, serializeSliderWebComponent } from './sliderWebComponent';

export default class ColorSliderWidgetWrapper extends ColorSliderWidgetGenerated {
}

export async function buildJsColorSliderWidget(
    dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await buildSliderWebComponent(
        dotNetObject, layerId, viewId, buildJsColorSliderWidgetGenerated);
}

export async function buildDotNetColorSliderWidget(
    jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await serializeSliderWebComponent(
        jsObject, layerId, viewId, buildDotNetColorSliderWidgetGenerated);
}
