import { buildDotNetSingleParameterValueGenerated } from './singleParameterValue.gb';
import { buildJsSingleParameterValueGenerated } from './singleParameterValue.gb';

export function buildDotNetSingleParameterValue(jsObject: any): any {
    return buildDotNetSingleParameterValueGenerated(jsObject);
}

export function buildJsSingleParameterValue(dotNetObject: any): any {
    return buildJsSingleParameterValueGenerated(dotNetObject);
}
