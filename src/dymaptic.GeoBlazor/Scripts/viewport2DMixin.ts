import { buildDotNetViewport2DMixinGenerated } from './viewport2DMixin.gb';
import { buildJsViewport2DMixinGenerated } from './viewport2DMixin.gb';

export function buildDotNetViewport2DMixin(jsObject: any): any {
    return buildDotNetViewport2DMixinGenerated(jsObject);
}

export function buildJsViewport2DMixin(dotNetObject: any): any {
    return buildJsViewport2DMixinGenerated(dotNetObject);
}
