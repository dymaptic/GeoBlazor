import { buildDotNetGraphQueryResultHeaderGenerated } from './graphQueryResultHeader.gb';
import { buildJsGraphQueryResultHeaderGenerated } from './graphQueryResultHeader.gb';

export function buildDotNetGraphQueryResultHeader(jsObject: any): any {
    return buildDotNetGraphQueryResultHeaderGenerated(jsObject);
}

export function buildJsGraphQueryResultHeader(dotNetObject: any): any {
    return buildJsGraphQueryResultHeaderGenerated(dotNetObject);
}
