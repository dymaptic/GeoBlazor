import { buildDotNetServiceDefinitionGenerated } from './serviceDefinition.gb';
import { buildJsServiceDefinitionGenerated } from './serviceDefinition.gb';

export function buildDotNetServiceDefinition(jsObject: any): any {
    return buildDotNetServiceDefinitionGenerated(jsObject);
}

export function buildJsServiceDefinition(dotNetObject: any): any {
    return buildJsServiceDefinitionGenerated(dotNetObject);
}
