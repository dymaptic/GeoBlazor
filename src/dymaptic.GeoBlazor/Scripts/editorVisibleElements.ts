import { buildDotNetEditorVisibleElementsGenerated } from './editorVisibleElements.gb';
import { buildJsEditorVisibleElementsGenerated } from './editorVisibleElements.gb';

export function buildDotNetEditorVisibleElements(jsObject: any): any {
    return buildDotNetEditorVisibleElementsGenerated(jsObject);
}

export function buildJsEditorVisibleElements(dotNetObject: any): any {
    return buildJsEditorVisibleElementsGenerated(dotNetObject);
}
