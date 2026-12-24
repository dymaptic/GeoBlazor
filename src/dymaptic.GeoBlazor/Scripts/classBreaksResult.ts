import { buildDotNetClassBreaksResultGenerated } from './classBreaksResult.gb';
import { buildJsClassBreaksResultGenerated } from './classBreaksResult.gb';

export function buildDotNetClassBreaksResult(jsObject: any): any {
    return buildDotNetClassBreaksResultGenerated(jsObject);
}

export function buildJsClassBreaksResult(dotNetObject: any): any {
    return buildJsClassBreaksResultGenerated(dotNetObject);
}
