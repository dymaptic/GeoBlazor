import { buildDotNetNullNodeGenerated } from './nullNode.gb';
import { buildJsNullNodeGenerated } from './nullNode.gb';

export function buildDotNetNullNode(jsObject: any): any {
    return buildDotNetNullNodeGenerated(jsObject);
}

export function buildJsNullNode(dotNetObject: any): any {
    return buildJsNullNodeGenerated(dotNetObject);
}
