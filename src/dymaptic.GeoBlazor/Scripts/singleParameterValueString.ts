import { buildDotNetSingleParameterValueStringGenerated } from './singleParameterValueString.gb';
import { buildJsSingleParameterValueStringGenerated } from './singleParameterValueString.gb';

export function buildDotNetSingleParameterValueString(jsObject: any): any {
    return buildDotNetSingleParameterValueStringGenerated(jsObject);
}

export function buildJsSingleParameterValueString(dotNetObject: any): any {
    return buildJsSingleParameterValueStringGenerated(dotNetObject);
}
