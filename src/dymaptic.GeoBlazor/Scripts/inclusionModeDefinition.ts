import { buildJsInclusionModeDefinitionGenerated } from './inclusionModeDefinition.gb';
import { buildDotNetInclusionModeDefinitionGenerated } from './inclusionModeDefinition.gb';

export function buildDotNetInclusionModeDefinition(jsObject: any): any {
    return buildDotNetInclusionModeDefinitionGenerated(jsObject);
}

export function buildJsInclusionModeDefinition(dotNetObject: any): any {
    return buildJsInclusionModeDefinitionGenerated(dotNetObject);
}
