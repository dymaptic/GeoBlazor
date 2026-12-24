import { buildDotNetIntervalNodeGenerated } from './intervalNode.gb';
import { buildJsIntervalNodeGenerated } from './intervalNode.gb';

export function buildDotNetIntervalNode(jsObject: any): any {
    return buildDotNetIntervalNodeGenerated(jsObject);
}

export function buildJsIntervalNode(dotNetObject: any): any {
    return buildJsIntervalNodeGenerated(dotNetObject);
}
