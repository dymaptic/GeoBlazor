import { buildDotNetTextSymbolPropertiesGenerated } from './textSymbolProperties.gb';
import { buildJsTextSymbolPropertiesGenerated } from './textSymbolProperties.gb';

export function buildDotNetTextSymbolProperties(jsObject: any): any {
    return buildDotNetTextSymbolPropertiesGenerated(jsObject);
}

export function buildJsTextSymbolProperties(dotNetObject: any): any {
    return buildJsTextSymbolPropertiesGenerated(dotNetObject);
}
