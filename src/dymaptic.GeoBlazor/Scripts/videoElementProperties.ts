import { buildDotNetVideoElementPropertiesGenerated } from './videoElementProperties.gb';
import { buildJsVideoElementPropertiesGenerated } from './videoElementProperties.gb';

export function buildDotNetVideoElementProperties(jsObject: any): any {
    return buildDotNetVideoElementPropertiesGenerated(jsObject);
}

export function buildJsVideoElementProperties(dotNetObject: any): any {
    return buildJsVideoElementPropertiesGenerated(dotNetObject);
}
