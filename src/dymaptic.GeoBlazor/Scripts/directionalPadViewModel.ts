// override generated code in this file
import DirectionalPadViewModelGenerated from './directionalPadViewModel.gb';
import type DirectionalPadViewModel from '@arcgis/core/widgets/DirectionalPad/DirectionalPadViewModel';

export default class DirectionalPadViewModelWrapper extends DirectionalPadViewModelGenerated {

    constructor(component: DirectionalPadViewModel) {
        super(component);
    }
    
}

export async function buildDotNetDirectionalPadViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectionalPadViewModelGenerated } = await import('./directionalPadViewModel.gb');
    return await buildDotNetDirectionalPadViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsDirectionalPadViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectionalPadViewModelGenerated } = await import('./directionalPadViewModel.gb');
    return await buildJsDirectionalPadViewModelGenerated(dotNetObject, layerId, viewId);
}
