import { buildDotNetAssetJSONGenerated } from './assetJSON.gb';
import { buildJsAssetJSONGenerated } from './assetJSON.gb';

export function buildDotNetAssetJSON(jsObject: any): any {
    return buildDotNetAssetJSONGenerated(jsObject);
}

export function buildJsAssetJSON(dotNetObject: any): any {
    return buildJsAssetJSONGenerated(dotNetObject);
}
