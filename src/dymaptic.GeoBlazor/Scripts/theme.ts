import { buildDotNetThemeGenerated } from './theme.gb';
import { buildJsThemeGenerated } from './theme.gb';

export function buildJsTheme(dotNetObject: any): any {
    return buildJsThemeGenerated(dotNetObject);
}

export function buildDotNetTheme(jsObject: any): any {
    return buildDotNetThemeGenerated(jsObject);
}
