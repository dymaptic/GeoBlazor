import { buildDotNetPictureFillSymbolPropertiesGenerated } from './pictureFillSymbolProperties.gb';
import { buildJsPictureFillSymbolPropertiesGenerated } from './pictureFillSymbolProperties.gb';

export function buildDotNetPictureFillSymbolProperties(jsObject: any): any {
    return buildDotNetPictureFillSymbolPropertiesGenerated(jsObject);
}

export function buildJsPictureFillSymbolProperties(dotNetObject: any): any {
    return buildJsPictureFillSymbolPropertiesGenerated(dotNetObject);
}
