import { buildDotNetDragEventOriginGenerated } from './dragEventOrigin.gb';
import { buildJsDragEventOriginGenerated } from './dragEventOrigin.gb';

export function buildDotNetDragEventOrigin(jsObject: any): any {
    return buildDotNetDragEventOriginGenerated(jsObject);
}

export function buildJsDragEventOrigin(dotNetObject: any): any {
    return buildJsDragEventOriginGenerated(dotNetObject);
}
