import { buildDotNetLayerMetadataGenerated } from './layerMetadata.gb';
import { buildJsLayerMetadataGenerated } from './layerMetadata.gb';

export function buildDotNetLayerMetadata(jsObject: any): any {
    return buildDotNetLayerMetadataGenerated(jsObject);
}

export function buildJsLayerMetadata(dotNetObject: any): any {
    return buildJsLayerMetadataGenerated(dotNetObject);
}
