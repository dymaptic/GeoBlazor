import { buildDotNetActionEventGenerated } from './actionEvent.gb';
import { buildJsActionEventGenerated } from './actionEvent.gb';

export function buildDotNetActionEvent(jsObject: any): any {
    return buildDotNetActionEventGenerated(jsObject);
}

export function buildJsActionEvent(dotNetObject: any): any {
    return buildJsActionEventGenerated(dotNetObject);
}
