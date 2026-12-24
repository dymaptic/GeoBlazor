// override generated code in this file
import ColorSizeSliderViewModelGenerated from './colorSizeSliderViewModel.gb';
import type ColorSizeSliderViewModel from '@arcgis/core/widgets/smartMapping/ColorSizeSlider/ColorSizeSliderViewModel';

export default class ColorSizeSliderViewModelWrapper extends ColorSizeSliderViewModelGenerated {

    constructor(component: ColorSizeSliderViewModel) {
        super(component);
    }
    
}

export async function buildDotNetColorSizeSliderViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetColorSizeSliderViewModelGenerated } = await import('./colorSizeSliderViewModel.gb');
    return await buildDotNetColorSizeSliderViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsColorSizeSliderViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsColorSizeSliderViewModelGenerated } = await import('./colorSizeSliderViewModel.gb');
    return await buildJsColorSizeSliderViewModelGenerated(dotNetObject, layerId, viewId);
}
