import { buildDotNetRelationParametersPropertiesGenerated } from './relationParametersProperties.gb';
import { buildJsRelationParametersPropertiesGenerated } from './relationParametersProperties.gb';

export function buildDotNetRelationParametersProperties(jsObject: any): any {
    return buildDotNetRelationParametersPropertiesGenerated(jsObject);
}

export function buildJsRelationParametersProperties(dotNetObject: any): any {
    return buildJsRelationParametersPropertiesGenerated(dotNetObject);
}
