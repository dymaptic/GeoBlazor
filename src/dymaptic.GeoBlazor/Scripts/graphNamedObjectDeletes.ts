import { buildDotNetGraphNamedObjectDeletesGenerated } from './graphNamedObjectDeletes.gb';
import { buildJsGraphNamedObjectDeletesGenerated } from './graphNamedObjectDeletes.gb';

export function buildDotNetGraphNamedObjectDeletes(jsObject: any): any {
    return buildDotNetGraphNamedObjectDeletesGenerated(jsObject);
}

export function buildJsGraphNamedObjectDeletes(dotNetObject: any): any {
    return buildJsGraphNamedObjectDeletesGenerated(dotNetObject);
}
