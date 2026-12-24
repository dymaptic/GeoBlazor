import { buildDotNetVirtualLightingGenerated } from './virtualLighting.gb';
import { buildJsVirtualLightingGenerated } from './virtualLighting.gb';

export function buildDotNetVirtualLighting(jsObject: any): any {
    return buildDotNetVirtualLightingGenerated(jsObject);
}

export function buildJsVirtualLighting(dotNetObject: any): any {
    return buildJsVirtualLightingGenerated(dotNetObject);
}
