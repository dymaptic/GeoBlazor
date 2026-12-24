// override generated code in this file
import BinaryColorSizeSliderViewModelGenerated from './binaryColorSizeSliderViewModel.gb';
import type BinaryColorSizeSliderViewModel from '@arcgis/core/widgets/smartMapping/BinaryColorSizeSlider/BinaryColorSizeSliderViewModel';

export default class BinaryColorSizeSliderViewModelWrapper extends BinaryColorSizeSliderViewModelGenerated {

    constructor(component: BinaryColorSizeSliderViewModel) {
        super(component);
    }
    
}

export async function buildDotNetBinaryColorSizeSliderViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBinaryColorSizeSliderViewModelGenerated } = await import('./binaryColorSizeSliderViewModel.gb');
    return await buildDotNetBinaryColorSizeSliderViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsBinaryColorSizeSliderViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBinaryColorSizeSliderViewModelGenerated } = await import('./binaryColorSizeSliderViewModel.gb');
    return await buildJsBinaryColorSizeSliderViewModelGenerated(dotNetObject, layerId, viewId);
}
