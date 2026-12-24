import { buildDotNetCIMScaleDependentSizeVariationGenerated } from './cIMScaleDependentSizeVariation.gb';
import { buildJsCIMScaleDependentSizeVariationGenerated } from './cIMScaleDependentSizeVariation.gb';

export function buildDotNetCIMScaleDependentSizeVariation(jsObject: any): any {
    return buildDotNetCIMScaleDependentSizeVariationGenerated(jsObject);
}

export function buildJsCIMScaleDependentSizeVariation(dotNetObject: any): any {
    return buildJsCIMScaleDependentSizeVariationGenerated(dotNetObject);
}
