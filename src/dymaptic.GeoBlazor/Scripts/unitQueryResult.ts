import { buildDotNetUnitQueryResultGenerated } from './unitQueryResult.gb';
import { buildJsUnitQueryResultGenerated } from './unitQueryResult.gb';

export function buildDotNetUnitQueryResult(jsObject: any): any {
    return buildDotNetUnitQueryResultGenerated(jsObject);
}

export function buildJsUnitQueryResult(dotNetObject: any): any {
    return buildJsUnitQueryResultGenerated(dotNetObject);
}
