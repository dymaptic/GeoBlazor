import { buildDotNetParamNodeGenerated } from './paramNode.gb';
import { buildJsParamNodeGenerated } from './paramNode.gb';

export function buildDotNetParamNode(jsObject: any): any {
    return buildDotNetParamNodeGenerated(jsObject);
}

export function buildJsParamNode(dotNetObject: any): any {
    return buildJsParamNodeGenerated(dotNetObject);
}
