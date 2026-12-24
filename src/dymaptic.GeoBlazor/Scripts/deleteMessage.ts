import { buildJsDeleteMessageGenerated } from './deleteMessage.gb';
import { buildDotNetDeleteMessageGenerated } from './deleteMessage.gb';

export function buildDotNetDeleteMessage(jsObject: any): any {
    return buildDotNetDeleteMessageGenerated(jsObject);
}

export function buildJsDeleteMessage(dotNetObject: any): any {
    return buildJsDeleteMessageGenerated(dotNetObject);
}
