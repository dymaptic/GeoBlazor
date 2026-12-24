import { buildJsInputPropertyMetadataGenerated } from './inputPropertyMetadata.gb';
import { buildDotNetInputPropertyMetadataGenerated } from './inputPropertyMetadata.gb';

export function buildDotNetInputPropertyMetadata(jsObject: any): any {
    return buildDotNetInputPropertyMetadataGenerated(jsObject);
}

export function buildJsInputPropertyMetadata(dotNetObject: any): any {
    return buildJsInputPropertyMetadataGenerated(dotNetObject);
}
