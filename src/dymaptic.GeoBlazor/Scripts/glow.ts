import { buildDotNetGlowGenerated } from './glow.gb';
import { buildJsGlowGenerated } from './glow.gb';

export function buildDotNetGlow(jsObject: any): any {
    return buildDotNetGlowGenerated(jsObject);
}

export function buildJsGlow(dotNetObject: any): any {
    return buildJsGlowGenerated(dotNetObject);
}
