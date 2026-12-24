import EditorWidgetGenerated from './editorWidget.gb';
import type { ArcgisEditor } from '@arcgis/map-components/dist/components/arcgis-editor';

export default class EditorWidgetWrapper extends EditorWidgetGenerated {
    
    constructor(widget: ArcgisEditor) {
        super(widget);
    }
}
export async function buildJsEditorWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorWidgetGenerated } = await import('./editorWidget.gb');
    return await buildJsEditorWidgetGenerated(dotNetObject, layerId, viewId);
}
export async function buildDotNetEditorWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorWidgetGenerated } = await import('./editorWidget.gb');
    return await buildDotNetEditorWidgetGenerated(jsObject, layerId, viewId);
}
