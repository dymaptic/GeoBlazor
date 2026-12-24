import { buildDotNetGeneralizeParametersPropertiesGenerated } from './generalizeParametersProperties.gb';
import { buildJsGeneralizeParametersPropertiesGenerated } from './generalizeParametersProperties.gb';

export function buildDotNetGeneralizeParametersProperties(jsObject: any): any {
    return buildDotNetGeneralizeParametersPropertiesGenerated(jsObject);
}

export function buildJsGeneralizeParametersProperties(dotNetObject: any): any {
    return buildJsGeneralizeParametersPropertiesGenerated(dotNetObject);
}
