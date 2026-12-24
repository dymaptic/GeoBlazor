// override generated code in this file
import SmartMappingSliderViewModelGenerated from './smartMappingSliderViewModel.gb';
import type SmartMappingSliderViewModel from '@arcgis/core/widgets/smartMapping/SmartMappingSliderViewModel';

export default class SmartMappingSliderViewModelWrapper extends SmartMappingSliderViewModelGenerated {

    constructor(component: SmartMappingSliderViewModel) {
        super(component);
    }
    
}

export async function buildJsSmartMappingSliderViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSmartMappingSliderViewModelGenerated } = await import('./smartMappingSliderViewModel.gb');
    return await buildJsSmartMappingSliderViewModelGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetSmartMappingSliderViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSmartMappingSliderViewModelGenerated } = await import('./smartMappingSliderViewModel.gb');
    return await buildDotNetSmartMappingSliderViewModelGenerated(jsObject, layerId, viewId);
}
