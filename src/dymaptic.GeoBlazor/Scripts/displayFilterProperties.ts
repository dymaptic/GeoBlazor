import { buildDotNetDisplayFilterPropertiesGenerated } from './displayFilterProperties.gb';
import { buildJsDisplayFilterPropertiesGenerated } from './displayFilterProperties.gb';

export function buildDotNetDisplayFilterProperties(jsObject: any): any {
    return buildDotNetDisplayFilterPropertiesGenerated(jsObject);
}

export function buildJsDisplayFilterProperties(dotNetObject: any): any {
    return buildJsDisplayFilterPropertiesGenerated(dotNetObject);
}
