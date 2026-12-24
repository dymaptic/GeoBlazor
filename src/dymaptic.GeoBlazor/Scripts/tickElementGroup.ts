import { buildJsTickElementGroupGenerated } from './tickElementGroup.gb';
import { buildDotNetTickElementGroupGenerated } from './tickElementGroup.gb';

export function buildDotNetTickElementGroup(jsObject: any): any {
    return buildDotNetTickElementGroupGenerated(jsObject);
}

export function buildJsTickElementGroup(dotNetObject: any): any {
    return buildJsTickElementGroupGenerated(dotNetObject);
}
