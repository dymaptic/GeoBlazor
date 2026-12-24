import CoordinateConversionViewModelGenerated from './coordinateConversionViewModel.gb';
// override generated code in this file
import type CoordinateConversionViewModel from '@arcgis/core/widgets/CoordinateConversion/CoordinateConversionViewModel';

export async function buildJsCoordinateConversionViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCoordinateConversionViewModelGenerated } = await import('./coordinateConversionViewModel.gb');
    return await buildJsCoordinateConversionViewModelGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetCoordinateConversionViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCoordinateConversionViewModelGenerated } = await import('./coordinateConversionViewModel.gb');
    return await buildDotNetCoordinateConversionViewModelGenerated(jsObject, layerId, viewId);
}

export default class CoordinateConversionViewModelWrapper extends CoordinateConversionViewModelGenerated {

    constructor(component: CoordinateConversionViewModel) {
        super(component);
    }
    
}
