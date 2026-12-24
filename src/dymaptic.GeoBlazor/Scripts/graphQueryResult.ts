import { buildDotNetGraphQueryResultGenerated } from './graphQueryResult.gb';
import { buildJsGraphQueryResultGenerated } from './graphQueryResult.gb';

export function buildDotNetGraphQueryResult(jsObject: any): any {
    return buildDotNetGraphQueryResultGenerated(jsObject);
}

export function buildJsGraphQueryResult(dotNetObject: any): any {
    return buildJsGraphQueryResultGenerated(dotNetObject);
}
