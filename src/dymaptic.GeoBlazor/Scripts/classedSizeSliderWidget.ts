import ClassedSizeSliderWidgetGenerated, {
    buildJsClassedSizeSliderWidgetGenerated,
    buildDotNetClassedSizeSliderWidgetGenerated
} from './classedSizeSliderWidget.gb';
import { buildSliderWebComponent, serializeSliderWebComponent } from './sliderWebComponent';

export default class ClassedSizeSliderWidgetWrapper extends ClassedSizeSliderWidgetGenerated {
}

export async function buildJsClassedSizeSliderWidget(
    dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await buildSliderWebComponent(
        dotNetObject, layerId, viewId, buildJsClassedSizeSliderWidgetGenerated);
}

export async function buildDotNetClassedSizeSliderWidget(
    jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await serializeSliderWebComponent(
        jsObject, layerId, viewId, buildDotNetClassedSizeSliderWidgetGenerated);
}
