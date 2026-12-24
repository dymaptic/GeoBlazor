import { buildDotNetJSONSupportMixinGenerated } from './jSONSupportMixin.gb';
import { buildJsJSONSupportMixinGenerated } from './jSONSupportMixin.gb';

export function buildDotNetJSONSupportMixin(jsObject: any): any {
    return buildDotNetJSONSupportMixinGenerated(jsObject);
}

export function buildJsJSONSupportMixin(dotNetObject: any): any {
    return buildJsJSONSupportMixinGenerated(dotNetObject);
}
