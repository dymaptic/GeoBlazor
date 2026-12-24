import { buildDotNetCircuitLocationGenerated } from './circuitLocation.gb';
import { buildJsCircuitLocationGenerated } from './circuitLocation.gb';

export function buildDotNetCircuitLocation(jsObject: any): any {
    return buildDotNetCircuitLocationGenerated(jsObject);
}

export function buildJsCircuitLocation(dotNetObject: any): any {
    return buildJsCircuitLocationGenerated(dotNetObject);
}
