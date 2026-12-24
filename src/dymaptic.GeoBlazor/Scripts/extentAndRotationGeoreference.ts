import { buildDotNetExtentAndRotationGeoreferenceGenerated } from './extentAndRotationGeoreference.gb';
import { buildJsExtentAndRotationGeoreferenceGenerated } from './extentAndRotationGeoreference.gb';

export function buildDotNetExtentAndRotationGeoreference(jsObject: any): any {
    return buildDotNetExtentAndRotationGeoreferenceGenerated(jsObject);
}

export function buildJsExtentAndRotationGeoreference(dotNetObject: any): any {
    return buildJsExtentAndRotationGeoreferenceGenerated(dotNetObject);
}
