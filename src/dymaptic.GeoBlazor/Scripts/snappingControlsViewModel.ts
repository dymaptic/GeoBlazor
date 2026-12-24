import { buildDotNetSnappingControlsViewModelGenerated } from './snappingControlsViewModel.gb';
import { buildJsSnappingControlsViewModelGenerated } from './snappingControlsViewModel.gb';
export function buildJsSnappingControlsViewModel(dotNetObject: any, viewId: string | null): any {
    return buildJsSnappingControlsViewModelGenerated(dotNetObject, viewId);
}     

export function buildDotNetSnappingControlsViewModel(jsObject: any): any {
    return buildDotNetSnappingControlsViewModelGenerated(jsObject);
}
