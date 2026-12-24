import { buildDotNetMarkerSymbolPropertiesGenerated } from './markerSymbolProperties.gb';
import { buildJsMarkerSymbolPropertiesGenerated } from './markerSymbolProperties.gb';

export function buildDotNetMarkerSymbolProperties(jsObject: any): any {
    return buildDotNetMarkerSymbolPropertiesGenerated(jsObject);
}

export function buildJsMarkerSymbolProperties(dotNetObject: any): any {
    return buildJsMarkerSymbolPropertiesGenerated(dotNetObject);
}
