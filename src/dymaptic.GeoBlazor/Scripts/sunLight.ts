import { buildJsSunLightGenerated } from './sunLight.gb';
import { buildDotNetSunLightGenerated } from './sunLight.gb';

export function buildDotNetSunLight(jsObject: any): any {
    return buildDotNetSunLightGenerated(jsObject);
}

export function buildJsSunLight(dotNetObject: any): any {
    return buildJsSunLightGenerated(dotNetObject);
}
