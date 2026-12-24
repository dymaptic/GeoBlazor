import { buildJsFindImagesParametersGenerated } from './findImagesParameters.gb';
import { buildDotNetFindImagesParametersGenerated } from './findImagesParameters.gb';

// override generated code in this file

export function buildJsFindImagesParameters(dotNetObject: any): any {
    return buildJsFindImagesParametersGenerated(dotNetObject);
}

export function buildDotNetFindImagesParameters(jsObject: any): any {
    return buildDotNetFindImagesParametersGenerated(jsObject);
}
