import { buildJsViewDragEventGenerated } from './viewDragEvent.gb';
import { buildDotNetViewDragEventGenerated } from './viewDragEvent.gb';

export function buildDotNetViewDragEvent(jsObject: any): any {
    return buildDotNetViewDragEventGenerated(jsObject);

}

export function buildJsViewDragEvent(dotNetObject: any): any {
    return buildJsViewDragEventGenerated(dotNetObject);

}
