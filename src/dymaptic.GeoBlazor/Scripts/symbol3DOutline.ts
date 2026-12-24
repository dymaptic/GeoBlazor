import { buildJsSymbol3DOutlineGenerated } from './symbol3DOutline.gb';
import { buildDotNetSymbol3DOutlineGenerated } from './symbol3DOutline.gb';
export function buildDotNetSymbol3DOutline(jsObject: any): any {
    return buildDotNetSymbol3DOutlineGenerated(jsObject);
}

export function buildJsSymbol3DOutline(dotNetObject: any): any {
    return buildJsSymbol3DOutlineGenerated(dotNetObject);
}
