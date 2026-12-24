import { buildDotNetSymbol3DFillMaterialGenerated } from './symbol3DFillMaterial.gb';
import { buildJsSymbol3DFillMaterialGenerated } from './symbol3DFillMaterial.gb';

export function buildDotNetSymbol3DFillMaterial(jsObject: any): any {
    return buildDotNetSymbol3DFillMaterialGenerated(jsObject);
}

export function buildJsSymbol3DFillMaterial(dotNetObject: any): any {
    return buildJsSymbol3DFillMaterialGenerated(dotNetObject);
}
