import { buildDotNetCornersGeoreferenceGenerated } from './cornersGeoreference.gb';
import { buildJsCornersGeoreferenceGenerated } from './cornersGeoreference.gb';

export function buildDotNetCornersGeoreference(jsObject: any): any {
    return buildDotNetCornersGeoreferenceGenerated(jsObject);
}

export function buildJsCornersGeoreference(dotNetObject: any): any {
    return buildJsCornersGeoreferenceGenerated(dotNetObject);
}
