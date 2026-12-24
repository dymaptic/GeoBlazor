import { buildDotNetViewingGenerated } from './viewing.gb';
import { buildJsViewingGenerated } from './viewing.gb';

export function buildJsViewing(dotNetObject: any): any {
    return buildJsViewingGenerated(dotNetObject);
}

export function buildDotNetViewing(jsObject: any): any {
    return buildDotNetViewingGenerated(jsObject);
}
