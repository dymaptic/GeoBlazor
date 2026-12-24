import { buildDotNetOrientedImageryViewerVisibleElementsGenerated } from './orientedImageryViewerVisibleElements.gb';
import { buildJsOrientedImageryViewerVisibleElementsGenerated } from './orientedImageryViewerVisibleElements.gb';

export function buildDotNetOrientedImageryViewerVisibleElements(jsObject: any): any {
    return buildDotNetOrientedImageryViewerVisibleElementsGenerated(jsObject);
}

export function buildJsOrientedImageryViewerVisibleElements(dotNetObject: any): any {
    return buildJsOrientedImageryViewerVisibleElementsGenerated(dotNetObject);
}
