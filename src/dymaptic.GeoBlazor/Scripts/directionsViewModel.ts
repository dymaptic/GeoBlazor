import DirectionsViewModelGenerated from './directionsViewModel.gb';
// override generated code in this file
import type DirectionsViewModel from '@arcgis/core/widgets/Directions/DirectionsViewModel';

export async function buildDotNetDirectionsViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectionsViewModelGenerated } = await import('./directionsViewModel.gb');
    return await buildDotNetDirectionsViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsDirectionsViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectionsViewModelGenerated } = await import('./directionsViewModel.gb');
    return await buildJsDirectionsViewModelGenerated(dotNetObject, layerId, viewId);
}

export default class DirectionsViewModelWrapper extends DirectionsViewModelGenerated {

    constructor(component: DirectionsViewModel) {
        super(component);
    }
    
}
