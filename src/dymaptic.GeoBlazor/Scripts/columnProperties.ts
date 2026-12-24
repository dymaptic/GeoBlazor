import { buildDotNetColumnPropertiesGenerated } from './columnProperties.gb';
import { buildJsColumnPropertiesGenerated } from './columnProperties.gb';

export function buildDotNetColumnProperties(jsObject: any): any {
    return buildDotNetColumnPropertiesGenerated(jsObject);
}

export function buildJsColumnProperties(dotNetObject: any): any {
    return buildJsColumnPropertiesGenerated(dotNetObject);
}
