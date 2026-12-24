import { buildDotNetSimpleMarkerSymbolPropertiesGenerated } from './simpleMarkerSymbolProperties.gb';
import { buildJsSimpleMarkerSymbolPropertiesGenerated } from './simpleMarkerSymbolProperties.gb';

export function buildDotNetSimpleMarkerSymbolProperties(jsObject: any): any {
    return buildDotNetSimpleMarkerSymbolPropertiesGenerated(jsObject);
}

export function buildJsSimpleMarkerSymbolProperties(dotNetObject: any): any {
    return buildJsSimpleMarkerSymbolPropertiesGenerated(dotNetObject);
}
