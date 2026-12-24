import { buildDotNetGraphPropertyPropertiesGenerated } from './graphPropertyProperties.gb';
import { buildJsGraphPropertyPropertiesGenerated } from './graphPropertyProperties.gb';

export function buildDotNetGraphPropertyProperties(jsObject: any): any {
    return buildDotNetGraphPropertyPropertiesGenerated(jsObject);
}

export function buildJsGraphPropertyProperties(dotNetObject: any): any {
    return buildJsGraphPropertyPropertiesGenerated(dotNetObject);
}
