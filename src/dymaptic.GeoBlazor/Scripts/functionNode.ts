import { buildDotNetFunctionNodeGenerated } from './functionNode.gb';
import { buildJsFunctionNodeGenerated } from './functionNode.gb';

export function buildDotNetFunctionNode(jsObject: any): any {
    return buildDotNetFunctionNodeGenerated(jsObject);
}

export function buildJsFunctionNode(dotNetObject: any): any {
    return buildJsFunctionNodeGenerated(dotNetObject);
}
