import { buildDotNetDifferencesTypeGenerated } from './differencesType.gb';
import { buildJsDifferencesTypeGenerated } from './differencesType.gb';

export function buildDotNetDifferencesType(jsObject: any): any {
    return buildDotNetDifferencesTypeGenerated(jsObject);
}

export function buildJsDifferencesType(dotNetObject: any): any {
    return buildJsDifferencesTypeGenerated(dotNetObject);
}
