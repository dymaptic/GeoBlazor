import { buildDotNetClusterTitleGenerated } from './clusterTitle.gb';
import { buildJsClusterTitleGenerated } from './clusterTitle.gb';

export function buildJsClusterTitle(dotNetObject: any): any {
    return buildJsClusterTitleGenerated(dotNetObject);
}     

export function buildDotNetClusterTitle(jsObject: any): any {
    return buildDotNetClusterTitleGenerated(jsObject);
}
