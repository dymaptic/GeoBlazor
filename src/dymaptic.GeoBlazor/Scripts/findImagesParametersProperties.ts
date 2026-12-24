import { buildDotNetFindImagesParametersPropertiesGenerated } from './findImagesParametersProperties.gb';
import { buildJsFindImagesParametersPropertiesGenerated } from './findImagesParametersProperties.gb';

export function buildDotNetFindImagesParametersProperties(jsObject: any): any {
    return buildDotNetFindImagesParametersPropertiesGenerated(jsObject);
}

export function buildJsFindImagesParametersProperties(dotNetObject: any): any {
    return buildJsFindImagesParametersPropertiesGenerated(dotNetObject);
}
