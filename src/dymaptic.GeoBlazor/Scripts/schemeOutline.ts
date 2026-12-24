import { buildDotNetSchemeOutlineGenerated } from './schemeOutline.gb';
import { buildJsSchemeOutlineGenerated } from './schemeOutline.gb';

export function buildDotNetSchemeOutline(jsObject: any): any {
    return buildDotNetSchemeOutlineGenerated(jsObject);
}

export function buildJsSchemeOutline(dotNetObject: any): any {
    return buildJsSchemeOutlineGenerated(dotNetObject);
}
