import { buildDotNetCircuitExportPropertiesGenerated } from './circuitExportProperties.gb';
import { buildJsCircuitExportPropertiesGenerated } from './circuitExportProperties.gb';

export function buildDotNetCircuitExportProperties(jsObject: any): any {
    return buildDotNetCircuitExportPropertiesGenerated(jsObject);
}

export function buildJsCircuitExportProperties(dotNetObject: any): any {
    return buildJsCircuitExportPropertiesGenerated(dotNetObject);
}
