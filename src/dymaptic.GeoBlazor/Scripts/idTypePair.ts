import { buildDotNetIdTypePairGenerated } from './idTypePair.gb';
import { buildJsIdTypePairGenerated } from './idTypePair.gb';

export function buildDotNetIdTypePair(jsObject: any): any {
    return buildDotNetIdTypePairGenerated(jsObject);
}

export function buildJsIdTypePair(dotNetObject: any): any {
    return buildJsIdTypePairGenerated(dotNetObject);
}
