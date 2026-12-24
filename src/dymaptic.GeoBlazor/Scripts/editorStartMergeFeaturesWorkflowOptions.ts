import { buildDotNetEditorStartMergeFeaturesWorkflowOptionsGenerated } from './editorStartMergeFeaturesWorkflowOptions.gb';
import { buildJsEditorStartMergeFeaturesWorkflowOptionsGenerated } from './editorStartMergeFeaturesWorkflowOptions.gb';

export function buildDotNetEditorStartMergeFeaturesWorkflowOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetEditorStartMergeFeaturesWorkflowOptionsGenerated(jsObject, layerId, viewId);
}

export function buildJsEditorStartMergeFeaturesWorkflowOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsEditorStartMergeFeaturesWorkflowOptionsGenerated(dotNetObject, layerId, viewId);
}
