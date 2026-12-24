import { buildDotNetImageElementPropertiesGenerated } from './imageElementProperties.gb';
import { buildJsImageElementPropertiesGenerated } from './imageElementProperties.gb';

export function buildDotNetImageElementProperties(jsObject: any): any {
    return buildDotNetImageElementPropertiesGenerated(jsObject);
}

export function buildJsImageElementProperties(dotNetObject: any): any {
    return buildJsImageElementPropertiesGenerated(dotNetObject);
}
