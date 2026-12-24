import { buildJsNavigationGenerated } from './navigation.gb';
import { buildDotNetNavigationGenerated } from './navigation.gb';
export function buildDotNetNavigation(jsObject: any): any {
    return buildDotNetNavigationGenerated(jsObject);
}

export function buildJsNavigation(dotNetObject: any): any {
    return buildJsNavigationGenerated(dotNetObject);
}
