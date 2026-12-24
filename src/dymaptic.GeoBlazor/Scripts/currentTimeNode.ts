import { buildDotNetCurrentTimeNodeGenerated } from './currentTimeNode.gb';
import { buildJsCurrentTimeNodeGenerated } from './currentTimeNode.gb';

export function buildDotNetCurrentTimeNode(jsObject: any): any {
    return buildDotNetCurrentTimeNodeGenerated(jsObject);
}

export function buildJsCurrentTimeNode(dotNetObject: any): any {
    return buildJsCurrentTimeNodeGenerated(dotNetObject);
}
