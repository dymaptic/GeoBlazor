import { buildDotNetSequenceOrderFieldInfoJSONGenerated } from './sequenceOrderFieldInfoJSON.gb';
import { buildJsSequenceOrderFieldInfoJSONGenerated } from './sequenceOrderFieldInfoJSON.gb';

export function buildDotNetSequenceOrderFieldInfoJSON(jsObject: any): any {
    return buildDotNetSequenceOrderFieldInfoJSONGenerated(jsObject);
}

export function buildJsSequenceOrderFieldInfoJSON(dotNetObject: any): any {
    return buildJsSequenceOrderFieldInfoJSONGenerated(dotNetObject);
}
