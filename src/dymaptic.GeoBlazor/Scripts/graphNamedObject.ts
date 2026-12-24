import { buildJsGraphNamedObjectGenerated } from './graphNamedObject.gb';
import { buildDotNetGraphNamedObjectGenerated } from './graphNamedObject.gb';

export function buildDotNetGraphNamedObject(jsObject: any): any {
    return buildDotNetGraphNamedObjectGenerated(jsObject);
}

export function buildJsGraphNamedObject(dotNetObject: any): any {
    return buildJsGraphNamedObjectGenerated(dotNetObject);
}
