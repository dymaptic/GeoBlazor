import { buildDotNetCasterGenerated } from './caster.gb';
import { buildJsCasterGenerated } from './caster.gb';

export function buildDotNetCaster(jsObject: any): any {
    return buildDotNetCasterGenerated(jsObject);
}

export function buildJsCaster(dotNetObject: any): any {
    return buildJsCasterGenerated(dotNetObject);
}
