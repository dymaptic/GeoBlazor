import ClassedColorSliderWidgetGenerated, {
    buildJsClassedColorSliderWidgetGenerated,
    buildDotNetClassedColorSliderWidgetGenerated
} from './classedColorSliderWidget.gb';
import { buildSliderWebComponent, serializeSliderWebComponent } from './sliderWebComponent';

export default class ClassedColorSliderWidgetWrapper extends ClassedColorSliderWidgetGenerated {
}

export async function buildJsClassedColorSliderWidget(
    dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await buildSliderWebComponent(
        dotNetObject, layerId, viewId, buildJsClassedColorSliderWidgetGenerated);
}

export async function buildDotNetClassedColorSliderWidget(
    jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await serializeSliderWebComponent(
        jsObject, layerId, viewId, buildDotNetClassedColorSliderWidgetGenerated);
}
