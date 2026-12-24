import { buildJsTraceItemGenerated } from './traceItem.gb';
import { buildDotNetTraceItemGenerated } from './traceItem.gb';

export function buildDotNetTraceItem(jsObject: any): any {
    return buildDotNetTraceItemGenerated(jsObject);
}

export function buildJsTraceItem(dotNetObject: any): any {
    return buildJsTraceItemGenerated(dotNetObject);
}
