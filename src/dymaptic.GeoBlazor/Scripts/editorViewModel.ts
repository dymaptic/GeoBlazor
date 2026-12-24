// override generated code in this file
import EditorViewModelGenerated from './editorViewModel.gb';
import type EditorViewModel from '@arcgis/core/widgets/Editor/EditorViewModel';

export default class EditorViewModelWrapper extends EditorViewModelGenerated {

    constructor(component: EditorViewModel) {
        super(component);
    }

}

export async function buildDotNetEditorViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorViewModelGenerated } = await import('./editorViewModel.gb');
    return await buildDotNetEditorViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorViewModelGenerated } = await import('./editorViewModel.gb');
    return await buildJsEditorViewModelGenerated(dotNetObject, layerId, viewId);
}
