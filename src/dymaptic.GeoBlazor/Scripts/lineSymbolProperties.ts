import { buildDotNetLineSymbolPropertiesGenerated } from './lineSymbolProperties.gb';
import { buildJsLineSymbolPropertiesGenerated } from './lineSymbolProperties.gb';

export function buildDotNetLineSymbolProperties(jsObject: any): any {
    return buildDotNetLineSymbolPropertiesGenerated(jsObject);
}

export function buildJsLineSymbolProperties(dotNetObject: any): any {
    return buildJsLineSymbolPropertiesGenerated(dotNetObject);
}
