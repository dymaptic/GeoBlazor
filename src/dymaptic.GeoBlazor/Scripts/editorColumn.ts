// override generated code in this file
import EditorColumnGenerated from './editorColumn.gb';
import type EditorColumn from '@arcgis/core/widgets/FeatureTable/Grid/EditorColumn';

export default class EditorColumnWrapper extends EditorColumnGenerated {

    constructor(component: EditorColumn) {
        super(component);
    }

}

export async function buildDotNetEditorColumn(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorColumnGenerated } = await import('./editorColumn.gb');
    return await buildDotNetEditorColumnGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorColumn(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorColumnGenerated } = await import('./editorColumn.gb');
    return await buildJsEditorColumnGenerated(dotNetObject, layerId, viewId);
}
