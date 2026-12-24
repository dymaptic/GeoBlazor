import { buildJsSunLightingGenerated } from './sunLighting.gb';
import { buildDotNetSunLightingGenerated } from './sunLighting.gb';

export function buildDotNetSunLighting(jsObject: any): any {
    return buildDotNetSunLightingGenerated(jsObject);
}

export function buildJsSunLighting(dotNetObject: any): any {
    return buildJsSunLightingGenerated(dotNetObject);
}
