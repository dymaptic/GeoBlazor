import { buildDotNetFetchItemsParametersGenerated } from './fetchItemsParameters.gb';
import { buildJsFetchItemsParametersGenerated } from './fetchItemsParameters.gb';

export function buildDotNetFetchItemsParameters(jsObject: any): any {
    return buildDotNetFetchItemsParametersGenerated(jsObject);
}

export function buildJsFetchItemsParameters(dotNetObject: any): any {
    return buildJsFetchItemsParametersGenerated(dotNetObject);
}
