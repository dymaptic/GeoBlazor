import { buildDotNetMapServiceCapabilitiesOperationsGenerated } from './mapServiceCapabilitiesOperations.gb';
import { buildJsMapServiceCapabilitiesOperationsGenerated } from './mapServiceCapabilitiesOperations.gb';

export function buildDotNetMapServiceCapabilitiesOperations(jsObject: any): any {
    return buildDotNetMapServiceCapabilitiesOperationsGenerated(jsObject);
}

export function buildJsMapServiceCapabilitiesOperations(dotNetObject: any): any {
    return buildJsMapServiceCapabilitiesOperationsGenerated(dotNetObject);
}
