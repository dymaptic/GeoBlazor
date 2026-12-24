import QueryServiceGenerated from './queryService.gb';
// override generated code in this file
import * as queryService from '@arcgis/core/rest/query';

export async function buildJsQueryService(
    _dotNetObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // NOT USED
}

export async function buildDotNetQueryService(
    _jsObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // NOT USED
}

export default class QueryServiceWrapper extends QueryServiceGenerated {

    constructor(_component?: any) {
        super(queryService);
    }
    
}
