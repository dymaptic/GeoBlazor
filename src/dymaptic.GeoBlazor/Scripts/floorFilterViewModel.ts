import { buildDotNetFloorFilterViewModelGenerated } from './floorFilterViewModel.gb';

export function buildDotNetFloorFilterViewModel(jsObject: any): any {
    return buildDotNetFloorFilterViewModelGenerated(jsObject);
}

export async function buildJsFloorFilterViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFloorFilterViewModelGenerated } = await import('./floorFilterViewModel.gb');
    return await buildJsFloorFilterViewModelGenerated(dotNetObject, layerId, viewId);
}
