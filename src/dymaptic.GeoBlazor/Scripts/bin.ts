import { buildJsBinGenerated } from './bin.gb';
import { buildDotNetBinGenerated } from './bin.gb';

export function buildDotNetBin(jsObject: any): any {
    return buildDotNetBinGenerated(jsObject);
}

export function buildJsBin(dotNetObject: any): any {
    return buildJsBinGenerated(dotNetObject);
}
