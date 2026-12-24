import { buildDotNetIArcGISMapServiceGenerated } from './iArcGISMapService.gb';
import { buildJsIArcGISMapServiceGenerated } from './iArcGISMapService.gb';

export function buildDotNetIArcGISMapService(jsObject: any): any {
    return buildDotNetIArcGISMapServiceGenerated(jsObject);
}

export function buildJsIArcGISMapService(dotNetObject: any): any {
    return buildJsIArcGISMapServiceGenerated(dotNetObject);
}
