import { buildDotNetSearchTablePropertiesGenerated } from './searchTableProperties.gb';
import { buildJsSearchTablePropertiesGenerated } from './searchTableProperties.gb';

export function buildDotNetSearchTableProperties(jsObject: any): any {
    return buildDotNetSearchTablePropertiesGenerated(jsObject);
}

export function buildJsSearchTableProperties(dotNetObject: any): any {
    return buildJsSearchTablePropertiesGenerated(dotNetObject);
}
