import { buildDotNetSelectStartPayloadGenerated } from './selectStartPayload.gb';
import { buildJsSelectStartPayloadGenerated } from './selectStartPayload.gb';

export function buildDotNetSelectStartPayload(jsObject: any): any {
    return buildDotNetSelectStartPayloadGenerated(jsObject);
}

export function buildJsSelectStartPayload(dotNetObject: any): any {
    return buildJsSelectStartPayloadGenerated(dotNetObject);
}
