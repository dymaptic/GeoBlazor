import { buildDotNetBookmarksVisibleElementsGenerated } from './bookmarksVisibleElements.gb';
import { buildJsBookmarksVisibleElementsGenerated } from './bookmarksVisibleElements.gb';

export function buildJsBookmarksVisibleElements(dotNetObject: any): any {
    return buildJsBookmarksVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetBookmarksVisibleElements(jsObject: any): any {
    return buildDotNetBookmarksVisibleElementsGenerated(jsObject);
}
