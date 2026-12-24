import { buildDotNetArealUnitGenerated } from './arealUnit.gb';
import { buildJsArealUnitGenerated } from './arealUnit.gb';

export function buildDotNetArealUnit(jsObject: any): any {
    return buildDotNetArealUnitGenerated(jsObject);
}

export function buildJsArealUnit(dotNetObject: any): any {
    return buildJsArealUnitGenerated(dotNetObject);
}
