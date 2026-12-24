import { buildJsElevationQueryResultGenerated } from './elevationQueryResult.gb';
import { buildDotNetElevationQueryResultGenerated } from './elevationQueryResult.gb';

export function buildJsElevationQueryResult(dotNetObject: any): any {
    return buildJsElevationQueryResultGenerated(dotNetObject);
}

export function buildDotNetElevationQueryResult(jsObject: any): any {
    return buildDotNetElevationQueryResultGenerated(jsObject);
}
