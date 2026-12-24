import { buildDotNetVideoSourceGenerated } from './videoSource.gb';
import { buildJsVideoSourceGenerated } from './videoSource.gb';

export function buildDotNetVideoSource(jsObject: any): any {
    return buildDotNetVideoSourceGenerated(jsObject);
}

export function buildJsVideoSource(dotNetObject: any): any {
    return buildJsVideoSourceGenerated(dotNetObject);
}
