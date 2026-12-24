import OpacitySliderWidgetGenerated, {
    buildJsOpacitySliderWidgetGenerated,
    buildDotNetOpacitySliderWidgetGenerated
} from './opacitySliderWidget.gb';
import { buildSliderWebComponent, serializeSliderWebComponent } from './sliderWebComponent';

export default class OpacitySliderWidgetWrapper extends OpacitySliderWidgetGenerated {
}

export async function buildJsOpacitySliderWidget(
    dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await buildSliderWebComponent(
        dotNetObject, layerId, viewId, buildJsOpacitySliderWidgetGenerated);
}

export async function buildDotNetOpacitySliderWidget(
    jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await serializeSliderWebComponent(
        jsObject, layerId, viewId, buildDotNetOpacitySliderWidgetGenerated);
}
