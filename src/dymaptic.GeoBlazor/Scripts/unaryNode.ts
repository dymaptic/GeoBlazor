import { buildDotNetUnaryNodeGenerated } from './unaryNode.gb';
import { buildJsUnaryNodeGenerated } from './unaryNode.gb';

export function buildDotNetUnaryNode(jsObject: any): any {
    return buildDotNetUnaryNodeGenerated(jsObject);
}

export function buildJsUnaryNode(dotNetObject: any): any {
    return buildJsUnaryNodeGenerated(dotNetObject);
}
