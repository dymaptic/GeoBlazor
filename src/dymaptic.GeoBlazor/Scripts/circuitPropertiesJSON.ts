import { buildDotNetCircuitPropertiesJSONGenerated } from './circuitPropertiesJSON.gb';
import { buildJsCircuitPropertiesJSONGenerated } from './circuitPropertiesJSON.gb';

export function buildDotNetCircuitPropertiesJSON(jsObject: any): any {
    return buildDotNetCircuitPropertiesJSONGenerated(jsObject);
}

export function buildJsCircuitPropertiesJSON(dotNetObject: any): any {
    return buildJsCircuitPropertiesJSONGenerated(dotNetObject);
}
