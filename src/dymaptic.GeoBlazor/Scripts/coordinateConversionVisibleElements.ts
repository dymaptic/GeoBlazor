import { buildDotNetCoordinateConversionVisibleElementsGenerated } from './coordinateConversionVisibleElements.gb';
import { buildJsCoordinateConversionVisibleElementsGenerated } from './coordinateConversionVisibleElements.gb';

export function buildJsCoordinateConversionVisibleElements(dotNetObject: any): any {
    return buildJsCoordinateConversionVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetCoordinateConversionVisibleElements(jsObject: any): any {
    return buildDotNetCoordinateConversionVisibleElementsGenerated(jsObject);
}
