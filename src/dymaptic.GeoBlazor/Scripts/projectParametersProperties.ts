import { buildDotNetProjectParametersPropertiesGenerated } from './projectParametersProperties.gb';
import { buildJsProjectParametersPropertiesGenerated } from './projectParametersProperties.gb';

export function buildDotNetProjectParametersProperties(jsObject: any): any {
    return buildDotNetProjectParametersPropertiesGenerated(jsObject);
}

export function buildJsProjectParametersProperties(dotNetObject: any): any {
    return buildJsProjectParametersPropertiesGenerated(dotNetObject);
}
