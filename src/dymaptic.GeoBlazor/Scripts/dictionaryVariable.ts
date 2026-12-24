import { buildDotNetDictionaryVariableGenerated } from './dictionaryVariable.gb';
import { buildJsDictionaryVariableGenerated } from './dictionaryVariable.gb';

export function buildDotNetDictionaryVariable(jsObject: any): any {
    return buildDotNetDictionaryVariableGenerated(jsObject);
}

export function buildJsDictionaryVariable(dotNetObject: any): any {
    return buildJsDictionaryVariableGenerated(dotNetObject);
}
