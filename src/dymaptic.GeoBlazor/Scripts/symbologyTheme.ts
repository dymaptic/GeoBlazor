import { buildDotNetSymbologyThemeGenerated } from './symbologyTheme.gb';
import { buildJsSymbologyThemeGenerated } from './symbologyTheme.gb';

export function buildDotNetSymbologyTheme(jsObject: any): any {
    return buildDotNetSymbologyThemeGenerated(jsObject);
}

export function buildJsSymbologyTheme(dotNetObject: any): any {
    return buildJsSymbologyThemeGenerated(dotNetObject);
}
