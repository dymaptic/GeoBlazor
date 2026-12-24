import { buildDotNetQueryCircuitByLocationsPropertiesGenerated } from './queryCircuitByLocationsProperties.gb';
import { buildJsQueryCircuitByLocationsPropertiesGenerated } from './queryCircuitByLocationsProperties.gb';

export function buildDotNetQueryCircuitByLocationsProperties(jsObject: any): any {
    return buildDotNetQueryCircuitByLocationsPropertiesGenerated(jsObject);
}

export function buildJsQueryCircuitByLocationsProperties(dotNetObject: any): any {
    return buildJsQueryCircuitByLocationsPropertiesGenerated(dotNetObject);
}
