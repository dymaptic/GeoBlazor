import { buildDotNetMessageGenerated } from './message.gb';
import { buildJsMessageGenerated } from './message.gb';

export function buildDotNetMessage(jsObject: any): any {
    return buildDotNetMessageGenerated(jsObject);
}

export function buildJsMessage(dotNetObject: any): any {
    return buildJsMessageGenerated(dotNetObject);
}
