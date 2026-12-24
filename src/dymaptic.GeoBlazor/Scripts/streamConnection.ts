import { buildDotNetStreamConnectionGenerated } from './streamConnection.gb';
import { buildJsStreamConnectionGenerated } from './streamConnection.gb';

export function buildDotNetStreamConnection(jsObject: any): any {
    return buildDotNetStreamConnectionGenerated(jsObject);
}

export function buildJsStreamConnection(dotNetObject: any): any {
    return buildJsStreamConnectionGenerated(dotNetObject);
}
