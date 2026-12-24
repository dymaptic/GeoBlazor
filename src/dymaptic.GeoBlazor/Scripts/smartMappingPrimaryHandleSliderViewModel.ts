// override generated code in this file
import SmartMappingPrimaryHandleSliderViewModelGenerated from './smartMappingPrimaryHandleSliderViewModel.gb';
import type SmartMappingPrimaryHandleSliderViewModel from '@arcgis/core/widgets/smartMapping/SmartMappingPrimaryHandleSliderViewModel';

export default class SmartMappingPrimaryHandleSliderViewModelWrapper
    extends SmartMappingPrimaryHandleSliderViewModelGenerated {

    constructor(component: SmartMappingPrimaryHandleSliderViewModel) {
        super(component);
    }
    
}

export async function buildDotNetSmartMappingPrimaryHandleSliderViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSmartMappingPrimaryHandleSliderViewModelGenerated } =
        await import('./smartMappingPrimaryHandleSliderViewModel.gb');
    return await buildDotNetSmartMappingPrimaryHandleSliderViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsSmartMappingPrimaryHandleSliderViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSmartMappingPrimaryHandleSliderViewModelGenerated } =
        await import('./smartMappingPrimaryHandleSliderViewModel.gb');
    return await buildJsSmartMappingPrimaryHandleSliderViewModelGenerated(dotNetObject, layerId, viewId);
}
