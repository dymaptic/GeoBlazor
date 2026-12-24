import { buildDotNetPortalFolderGenerated } from './portalFolder.gb';
import { buildJsPortalFolderGenerated } from './portalFolder.gb';

export function buildJsPortalFolder(dotNetObject: any): any {
    return buildJsPortalFolderGenerated(dotNetObject);
}     

export function buildDotNetPortalFolder(jsObject: any): any {
    return buildDotNetPortalFolderGenerated(jsObject);
}
