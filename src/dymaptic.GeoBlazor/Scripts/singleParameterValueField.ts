import { buildDotNetSingleParameterValueFieldGenerated } from './singleParameterValueField.gb';
import { buildJsSingleParameterValueFieldGenerated } from './singleParameterValueField.gb';

export function buildDotNetSingleParameterValueField(jsObject: any): any {
    return buildDotNetSingleParameterValueFieldGenerated(jsObject);
}

export function buildJsSingleParameterValueField(dotNetObject: any): any {
    return buildJsSingleParameterValueFieldGenerated(dotNetObject);
}
