import { buildDotNetClearMessageGenerated } from './clearMessage.gb';
import { buildJsClearMessageGenerated } from './clearMessage.gb';

export function buildDotNetClearMessage(jsObject: any): any {
    return buildDotNetClearMessageGenerated(jsObject);
}

export function buildJsClearMessage(dotNetObject: any): any {
    return buildJsClearMessageGenerated(dotNetObject);
}
