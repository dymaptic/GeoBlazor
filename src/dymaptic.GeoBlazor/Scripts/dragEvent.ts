import { buildJsDragEventGenerated } from './dragEvent.gb';
import { buildDotNetDragEventGenerated } from './dragEvent.gb';

export function buildDotNetDragEvent(jsObject: any): any {
    return buildDotNetDragEventGenerated(jsObject);
}

export function buildJsDragEvent(dotNetObject: any): any {
    return buildJsDragEventGenerated(dotNetObject);
}
