import { buildDotNetCIMPrimitiveOverrideGenerated } from './cIMPrimitiveOverride.gb';
import { buildJsCIMPrimitiveOverrideGenerated } from './cIMPrimitiveOverride.gb';

export function buildDotNetCIMPrimitiveOverride(jsObject: any): any {
    return buildDotNetCIMPrimitiveOverrideGenerated(jsObject);
}

export function buildJsCIMPrimitiveOverride(dotNetObject: any): any {
    return buildJsCIMPrimitiveOverrideGenerated(dotNetObject);
}
