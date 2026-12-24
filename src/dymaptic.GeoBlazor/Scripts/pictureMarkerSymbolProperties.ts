import { buildDotNetPictureMarkerSymbolPropertiesGenerated } from './pictureMarkerSymbolProperties.gb';
import { buildJsPictureMarkerSymbolPropertiesGenerated } from './pictureMarkerSymbolProperties.gb';

export function buildDotNetPictureMarkerSymbolProperties(jsObject: any): any {
    return buildDotNetPictureMarkerSymbolPropertiesGenerated(jsObject);
}

export function buildJsPictureMarkerSymbolProperties(dotNetObject: any): any {
    return buildJsPictureMarkerSymbolPropertiesGenerated(dotNetObject);
}
