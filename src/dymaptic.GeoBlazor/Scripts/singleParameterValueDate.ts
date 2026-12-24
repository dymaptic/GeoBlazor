import { buildDotNetSingleParameterValueDateGenerated } from './singleParameterValueDate.gb';
import { buildJsSingleParameterValueDateGenerated } from './singleParameterValueDate.gb';

export function buildDotNetSingleParameterValueDate(jsObject: any): any {
    return buildDotNetSingleParameterValueDateGenerated(jsObject);
}

export function buildJsSingleParameterValueDate(dotNetObject: any): any {
    return buildJsSingleParameterValueDateGenerated(dotNetObject);
}
