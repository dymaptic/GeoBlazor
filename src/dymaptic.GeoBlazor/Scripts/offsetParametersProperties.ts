import { buildDotNetOffsetParametersPropertiesGenerated } from './offsetParametersProperties.gb';
import { buildJsOffsetParametersPropertiesGenerated } from './offsetParametersProperties.gb';

export function buildDotNetOffsetParametersProperties(jsObject: any): any {
    return buildDotNetOffsetParametersPropertiesGenerated(jsObject);
}

export function buildJsOffsetParametersProperties(dotNetObject: any): any {
    return buildJsOffsetParametersPropertiesGenerated(dotNetObject);
}
