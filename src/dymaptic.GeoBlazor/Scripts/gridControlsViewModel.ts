// override generated code in this file
import GridControlsViewModelGenerated from './gridControlsViewModel.gb';
import type GridControlsViewModel from '@arcgis/core/widgets/support/GridControls/GridControlsViewModel';

export default class GridControlsViewModelWrapper extends GridControlsViewModelGenerated {

    constructor(component: GridControlsViewModel) {
        super(component);
    }
    
}

export async function buildDotNetGridControlsViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGridControlsViewModelGenerated } = await import('./gridControlsViewModel.gb');
    return await buildDotNetGridControlsViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsGridControlsViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGridControlsViewModelGenerated } = await import('./gridControlsViewModel.gb');
    return await buildJsGridControlsViewModelGenerated(dotNetObject, layerId, viewId);
}
