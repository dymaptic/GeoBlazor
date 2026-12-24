import { buildDotNetNavigationActionMapGenerated } from './navigationActionMap.gb';
import { buildJsNavigationActionMapGenerated } from './navigationActionMap.gb';

export function buildDotNetNavigationActionMap(jsObject: any): any {
    return buildDotNetNavigationActionMapGenerated(jsObject);
}

export function buildJsNavigationActionMap(dotNetObject: any): any {
    return buildJsNavigationActionMapGenerated(dotNetObject);
}
