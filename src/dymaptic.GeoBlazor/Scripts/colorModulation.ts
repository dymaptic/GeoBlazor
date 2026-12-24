import { buildDotNetColorModulationGenerated } from './colorModulation.gb';
import { buildJsColorModulationGenerated } from './colorModulation.gb';

export function buildDotNetColorModulation(jsObject: any): any {
    return buildDotNetColorModulationGenerated(jsObject);
}

export function buildJsColorModulation(dotNetObject: any): any {
    return buildJsColorModulationGenerated(dotNetObject);
}
