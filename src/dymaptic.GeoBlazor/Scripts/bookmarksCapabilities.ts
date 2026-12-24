import { buildDotNetBookmarksCapabilitiesGenerated } from './bookmarksCapabilities.gb';
import { buildJsBookmarksCapabilitiesGenerated } from './bookmarksCapabilities.gb';

export function buildJsBookmarksCapabilities(dotNetObject: any): any {
    return buildJsBookmarksCapabilitiesGenerated(dotNetObject);
}     

export function buildDotNetBookmarksCapabilities(jsObject: any): any {
    return buildDotNetBookmarksCapabilitiesGenerated(jsObject);
}
