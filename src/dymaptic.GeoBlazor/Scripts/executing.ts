import { buildDotNetExecutingGenerated } from './executing.gb';
import { buildJsExecutingGenerated } from './executing.gb';

export function buildDotNetExecuting(jsObject: any): any {
    return buildDotNetExecutingGenerated(jsObject);
}

export function buildJsExecuting(dotNetObject: any): any {
    return buildJsExecutingGenerated(dotNetObject);
}
