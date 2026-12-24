import { buildDotNetTimeNodeGenerated } from './timeNode.gb';
import { buildJsTimeNodeGenerated } from './timeNode.gb';

export function buildDotNetTimeNode(jsObject: any): any {
    return buildDotNetTimeNodeGenerated(jsObject);
}

export function buildJsTimeNode(dotNetObject: any): any {
    return buildJsTimeNodeGenerated(dotNetObject);
}
