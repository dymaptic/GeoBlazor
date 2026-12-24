import { buildJsElevationLayerElevationQueryResultGenerated } from './elevationLayerElevationQueryResult.gb';
import { buildDotNetElevationLayerElevationQueryResultGenerated } from './elevationLayerElevationQueryResult.gb';

export function buildJsElevationLayerElevationQueryResult(dotNetObject: any): any {
    return buildJsElevationLayerElevationQueryResultGenerated(dotNetObject);
}     

export function buildDotNetElevationLayerElevationQueryResult(jsObject: any): any {
    return buildDotNetElevationLayerElevationQueryResultGenerated(jsObject);
}
