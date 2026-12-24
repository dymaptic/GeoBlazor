// override generated code in this file
import SketchViewModelGenerated from './sketchViewModel.gb';
import type SketchViewModel from '@arcgis/core/widgets/Sketch/SketchViewModel';

export default class SketchViewModelWrapper extends SketchViewModelGenerated {

    constructor(component: SketchViewModel) {
        super(component);
    }

}

export async function buildDotNetSketchViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSketchViewModelGenerated } = await import('./sketchViewModel.gb');
    return await buildDotNetSketchViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsSketchViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSketchViewModelGenerated } = await import('./sketchViewModel.gb');
    return await buildJsSketchViewModelGenerated(dotNetObject, layerId, viewId);
}
