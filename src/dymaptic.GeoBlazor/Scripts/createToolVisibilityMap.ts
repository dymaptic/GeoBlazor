import { buildDotNetCreateToolVisibilityMapGenerated } from './createToolVisibilityMap.gb';
import { buildJsCreateToolVisibilityMapGenerated } from './createToolVisibilityMap.gb';

export function buildDotNetCreateToolVisibilityMap(jsObject: any): any {
    return buildDotNetCreateToolVisibilityMapGenerated(jsObject);
}

export function buildJsCreateToolVisibilityMap(dotNetObject: any): any {
    return buildJsCreateToolVisibilityMapGenerated(dotNetObject);
}
