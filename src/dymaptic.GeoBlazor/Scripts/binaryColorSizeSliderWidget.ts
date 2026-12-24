import BinaryColorSizeSliderWidgetGenerated, {
    buildJsBinaryColorSizeSliderWidgetGenerated,
    buildDotNetBinaryColorSizeSliderWidgetGenerated
} from './binaryColorSizeSliderWidget.gb';
import { buildSliderWebComponent, serializeSliderWebComponent } from './sliderWebComponent';

export default class BinaryColorSizeSliderWidgetWrapper extends BinaryColorSizeSliderWidgetGenerated {
}

export async function buildJsBinaryColorSizeSliderWidget(
    dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await buildSliderWebComponent(
        dotNetObject, layerId, viewId, buildJsBinaryColorSizeSliderWidgetGenerated);
}

export async function buildDotNetBinaryColorSizeSliderWidget(
    jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await serializeSliderWebComponent(
        jsObject, layerId, viewId, buildDotNetBinaryColorSizeSliderWidgetGenerated);
}
