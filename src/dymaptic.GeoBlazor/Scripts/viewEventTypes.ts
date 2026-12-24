import { buildJsViewEventTypesGenerated } from './viewEventTypes.gb';
import { buildDotNetViewEventTypesGenerated } from './viewEventTypes.gb';

export function buildDotNetViewEventTypes(jsObject: any): any {
    return buildDotNetViewEventTypesGenerated(jsObject);
}

export function buildJsViewEventTypes(dotNetObject: any): any {
    return buildJsViewEventTypesGenerated(dotNetObject);
}
