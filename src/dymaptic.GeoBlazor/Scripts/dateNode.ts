import { buildDotNetDateNodeGenerated } from './dateNode.gb';
import { buildJsDateNodeGenerated } from './dateNode.gb';

export function buildDotNetDateNode(jsObject: any): any {
    return buildDotNetDateNodeGenerated(jsObject);
}

export function buildJsDateNode(dotNetObject: any): any {
    return buildJsDateNodeGenerated(dotNetObject);
}
