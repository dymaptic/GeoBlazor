import { buildDotNetFlowSchemeGenerated } from './flowScheme.gb';
import { buildJsFlowSchemeGenerated } from './flowScheme.gb';

export function buildDotNetFlowScheme(jsObject: any): any {
    return buildDotNetFlowSchemeGenerated(jsObject);
}

export function buildJsFlowScheme(dotNetObject: any): any {
    return buildJsFlowSchemeGenerated(dotNetObject);
}
