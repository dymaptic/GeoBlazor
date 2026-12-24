import { buildJsHoldEventGenerated } from './holdEvent.gb';
import { buildDotNetHoldEventGenerated } from './holdEvent.gb';

export function buildDotNetHoldEvent(jsObject: any): any {
    return buildDotNetHoldEventGenerated(jsObject);
}

export function buildJsHoldEvent(dotNetObject: any): any {
    return buildJsHoldEventGenerated(dotNetObject);
}
