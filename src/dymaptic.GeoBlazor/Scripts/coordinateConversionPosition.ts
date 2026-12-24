import { buildDotNetCoordinateConversionPositionGenerated } from './coordinateConversionPosition.gb';
import { buildJsCoordinateConversionPositionGenerated } from './coordinateConversionPosition.gb';

export function buildDotNetCoordinateConversionPosition(jsObject: any): any {
    return buildDotNetCoordinateConversionPositionGenerated(jsObject);
}

export function buildJsCoordinateConversionPosition(dotNetObject: any): any {
    return buildJsCoordinateConversionPositionGenerated(dotNetObject);
}
