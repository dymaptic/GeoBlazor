import { buildJsGPMessageGenerated } from './gPMessage.gb';
import { buildDotNetGPMessageGenerated } from './gPMessage.gb';

export function buildDotNetGPMessage(jsObject: any): any {
    return buildDotNetGPMessageGenerated(jsObject);
}

export function buildJsGPMessage(dotNetObject: any): any {
    return buildJsGPMessageGenerated(dotNetObject);
}
