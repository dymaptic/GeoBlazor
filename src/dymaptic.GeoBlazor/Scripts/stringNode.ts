import { buildDotNetStringNodeGenerated } from './stringNode.gb';
import { buildJsStringNodeGenerated } from './stringNode.gb';

export function buildDotNetStringNode(jsObject: any): any {
    return buildDotNetStringNodeGenerated(jsObject);
}

export function buildJsStringNode(dotNetObject: any): any {
    return buildJsStringNodeGenerated(dotNetObject);
}
