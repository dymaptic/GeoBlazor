import { buildDotNetNumberNodeGenerated } from './numberNode.gb';
import { buildJsNumberNodeGenerated } from './numberNode.gb';

export function buildDotNetNumberNode(jsObject: any): any {
    return buildDotNetNumberNodeGenerated(jsObject);
}

export function buildJsNumberNode(dotNetObject: any): any {
    return buildJsNumberNodeGenerated(dotNetObject);
}
