import { buildDotNetSourcePositionGenerated } from './sourcePosition.gb';
import { buildJsSourcePositionGenerated } from './sourcePosition.gb';

export function buildDotNetSourcePosition(jsObject: any): any {
    return buildDotNetSourcePositionGenerated(jsObject);
}

export function buildJsSourcePosition(dotNetObject: any): any {
    return buildJsSourcePositionGenerated(dotNetObject);
}
