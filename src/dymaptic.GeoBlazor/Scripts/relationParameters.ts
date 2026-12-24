import { buildJsRelationParametersGenerated } from './relationParameters.gb';
import { buildDotNetRelationParametersGenerated } from './relationParameters.gb';

export function buildDotNetRelationParameters(jsObject: any): any {
    return buildDotNetRelationParametersGenerated(jsObject);
}

export function buildJsRelationParameters(dotNetObject: any): any {
    return buildJsRelationParametersGenerated(dotNetObject);
}
