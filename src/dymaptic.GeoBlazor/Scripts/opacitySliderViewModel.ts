// override generated code in this file
import OpacitySliderViewModelGenerated from './opacitySliderViewModel.gb';
import type OpacitySliderViewModel from '@arcgis/core/widgets/smartMapping/OpacitySlider/OpacitySliderViewModel';

export default class OpacitySliderViewModelWrapper extends OpacitySliderViewModelGenerated {

    constructor(component: OpacitySliderViewModel) {
        super(component);
    }
    
}

export async function buildDotNetOpacitySliderViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOpacitySliderViewModelGenerated } = await import('./opacitySliderViewModel.gb');
    return await buildDotNetOpacitySliderViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsOpacitySliderViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOpacitySliderViewModelGenerated } = await import('./opacitySliderViewModel.gb');
    return await buildJsOpacitySliderViewModelGenerated(dotNetObject, layerId, viewId);
}
