import type OrientedImageryViewerViewModel from '@arcgis/core/widgets/OrientedImageryViewer/OrientedImageryViewerViewModel';
import OrientedImageryViewerViewModelGenerated from './orientedImageryViewerViewModel.gb';

export async function buildDotNetOrientedImageryViewerViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOrientedImageryViewerViewModelGenerated } = await import('./orientedImageryViewerViewModel.gb');
    return await buildDotNetOrientedImageryViewerViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsOrientedImageryViewerViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOrientedImageryViewerViewModelGenerated } = await import('./orientedImageryViewerViewModel.gb');
    return await buildJsOrientedImageryViewerViewModelGenerated(dotNetObject, layerId, viewId);
}

export default class OrientedImageryViewerViewModelWrapper extends OrientedImageryViewerViewModelGenerated {

    constructor(component: OrientedImageryViewerViewModel) {
        super(component);
    }

}
