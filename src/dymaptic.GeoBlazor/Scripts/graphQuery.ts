import { buildJsGraphQueryGenerated } from './graphQuery.gb';
import { buildDotNetGraphQueryGenerated } from './graphQuery.gb';

export function buildDotNetGraphQuery(jsObject: any): any {
    return buildDotNetGraphQueryGenerated(jsObject);
}

export function buildJsGraphQuery(dotNetObject: any): any {
    return buildJsGraphQueryGenerated(dotNetObject);
}
