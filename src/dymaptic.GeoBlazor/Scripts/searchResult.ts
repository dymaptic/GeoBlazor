import { buildJsSearchResultGenerated } from './searchResult.gb';

import {buildDotNetExtent} from './extent';
import {buildDotNetGraphic} from './graphic';

export function buildDotNetSearchResult(jsSearchResult: any, layerId: string | null, viewId: string | null): any {
    const dnSearchResult: any = {
        extent: buildDotNetExtent(jsSearchResult.extent),
        feature: buildDotNetGraphic(jsSearchResult.feature, layerId, viewId),
        name: jsSearchResult.name,
        target: buildDotNetGraphic(jsSearchResult.target, layerId, viewId)
    };

    return dnSearchResult;
}

export function buildJsSearchResult(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsSearchResultGenerated(dotNetObject, layerId, viewId);
}
