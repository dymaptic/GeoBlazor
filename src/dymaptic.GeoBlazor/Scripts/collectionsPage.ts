import { buildDotNetCollectionsPageGenerated } from './collectionsPage.gb';
import { buildJsCollectionsPageGenerated } from './collectionsPage.gb';

export function buildDotNetCollectionsPage(jsObject: any): any {
    return buildDotNetCollectionsPageGenerated(jsObject);
}

export function buildJsCollectionsPage(dotNetObject: any): any {
    return buildJsCollectionsPageGenerated(dotNetObject);
}
