import { buildJsFindParametersGenerated } from './findParameters.gb';
import { buildDotNetFindParametersGenerated } from './findParameters.gb';

export function buildDotNetFindParameters(jsObject: any): any {
    return buildDotNetFindParametersGenerated(jsObject);
}

export function buildJsFindParameters(dotNetObject: any): any {
    return buildJsFindParametersGenerated(dotNetObject);
}
