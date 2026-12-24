import { buildDotNetRestTimeUnitGenerated } from './restTimeUnit.gb';
import { buildJsRestTimeUnitGenerated } from './restTimeUnit.gb';

export function buildDotNetRestTimeUnit(jsObject: any): any {
    return buildDotNetRestTimeUnitGenerated(jsObject);
}

export function buildJsRestTimeUnit(dotNetObject: any): any {
    return buildJsRestTimeUnitGenerated(dotNetObject);
}
