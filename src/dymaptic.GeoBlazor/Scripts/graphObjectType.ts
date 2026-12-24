import { buildDotNetGraphObjectTypeGenerated } from './graphObjectType.gb';
import { buildJsGraphObjectTypeGenerated } from './graphObjectType.gb';

export function buildDotNetGraphObjectType(jsObject: any): any {
    return buildDotNetGraphObjectTypeGenerated(jsObject);
}

export function buildJsGraphObjectType(dotNetObject: any): any {
    return buildJsGraphObjectTypeGenerated(dotNetObject);
}
