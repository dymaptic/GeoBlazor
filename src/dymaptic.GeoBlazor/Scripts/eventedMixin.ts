import { buildDotNetEventedMixinGenerated } from './eventedMixin.gb';
import { buildJsEventedMixinGenerated } from './eventedMixin.gb';

export function buildDotNetEventedMixin(jsObject: any): any {
    return buildDotNetEventedMixinGenerated(jsObject);
}

export function buildJsEventedMixin(dotNetObject: any): any {
    return buildJsEventedMixinGenerated(dotNetObject);
}
