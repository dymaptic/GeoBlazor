import { buildDotNetGraphNamedObjectPropertiesGenerated } from './graphNamedObjectProperties.gb';
import { buildJsGraphNamedObjectPropertiesGenerated } from './graphNamedObjectProperties.gb';

export function buildDotNetGraphNamedObjectProperties(jsObject: any): any {
    return buildDotNetGraphNamedObjectPropertiesGenerated(jsObject);
}

export function buildJsGraphNamedObjectProperties(dotNetObject: any): any {
    return buildJsGraphNamedObjectPropertiesGenerated(dotNetObject);
}
