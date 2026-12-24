import { buildDotNetSymbol3DEmissiveGenerated } from './symbol3DEmissive.gb';
import { buildJsSymbol3DEmissiveGenerated } from './symbol3DEmissive.gb';

export function buildDotNetSymbol3DEmissive(jsObject: any): any {
    return buildDotNetSymbol3DEmissiveGenerated(jsObject);
}

export function buildJsSymbol3DEmissive(dotNetObject: any): any {
    return buildJsSymbol3DEmissiveGenerated(dotNetObject);
}
