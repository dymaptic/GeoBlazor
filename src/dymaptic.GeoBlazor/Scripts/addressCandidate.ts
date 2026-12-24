import { buildJsAddressCandidateGenerated } from './addressCandidate.gb';
import {buildDotNetExtent} from './extent';
import {buildDotNetPoint} from './point';
import {hasValue} from './geoBlazor';

export function buildDotNetAddressCandidate(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    return {
        address: jsObject.address,
        attributes: jsObject.attributes,
        extent: buildDotNetExtent(jsObject.extent),
        location: buildDotNetPoint(jsObject.location),
        score: jsObject.score
    };
}

export function buildJsAddressCandidate(dotNetObject: any): any {
    return buildJsAddressCandidateGenerated(dotNetObject);
}
