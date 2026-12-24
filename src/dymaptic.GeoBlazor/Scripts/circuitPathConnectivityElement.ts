import { buildDotNetCircuitPathConnectivityElementGenerated } from './circuitPathConnectivityElement.gb';
import { buildJsCircuitPathConnectivityElementGenerated } from './circuitPathConnectivityElement.gb';

export function buildDotNetCircuitPathConnectivityElement(jsObject: any): any {
    return buildDotNetCircuitPathConnectivityElementGenerated(jsObject);
}

export function buildJsCircuitPathConnectivityElement(dotNetObject: any): any {
    return buildJsCircuitPathConnectivityElementGenerated(dotNetObject);
}
