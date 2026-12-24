import { buildDotNetDimensionalDefinitionGenerated } from './dimensionalDefinition.gb';
import { buildJsDimensionalDefinitionGenerated } from './dimensionalDefinition.gb';

export function buildJsDimensionalDefinition(dotNetObject: any): any {
    return buildJsDimensionalDefinitionGenerated(dotNetObject);
}     

export function buildDotNetDimensionalDefinition(jsObject: any): any {
    return buildDotNetDimensionalDefinitionGenerated(jsObject);
}
