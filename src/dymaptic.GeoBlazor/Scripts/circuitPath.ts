import { buildDotNetCircuitPathGenerated } from './circuitPath.gb';
import { buildJsCircuitPathGenerated } from './circuitPath.gb';

export function buildDotNetCircuitPath(jsObject: any): any {
    return buildDotNetCircuitPathGenerated(jsObject);
}

export function buildJsCircuitPath(dotNetObject: any): any {
    return buildJsCircuitPathGenerated(dotNetObject);
}
