import { buildDotNetDisabledGenerated } from './disabled.gb';
import { buildJsDisabledGenerated } from './disabled.gb';

export function buildDotNetDisabled(jsObject: any): any {
    return buildDotNetDisabledGenerated(jsObject);
}

export function buildJsDisabled(dotNetObject: any): any {
    return buildJsDisabledGenerated(dotNetObject);
}
