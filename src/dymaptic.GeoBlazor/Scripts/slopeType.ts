import { buildDotNetSlopeTypeGenerated } from './slopeType.gb';
import { buildJsSlopeTypeGenerated } from './slopeType.gb';

export function buildDotNetSlopeType(jsObject: any): any {
    return buildDotNetSlopeTypeGenerated(jsObject);
}

export function buildJsSlopeType(dotNetObject: any): any {
    return buildJsSlopeTypeGenerated(dotNetObject);
}
