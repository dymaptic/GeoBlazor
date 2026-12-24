import { buildJsWMSSublayerGenerated } from './wMSSublayer.gb';
import { buildDotNetWMSSublayerGenerated } from './wMSSublayer.gb';

// override generated code in this file

export function buildJsWMSSublayer(dotNetObject: any): any {
    return buildJsWMSSublayerGenerated(dotNetObject);
}

export function buildDotNetWMSSublayer(jsObject: any): any {
    return buildDotNetWMSSublayerGenerated(jsObject);
}
