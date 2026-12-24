// override generated code in this file
import MultipartColorRamp from '@arcgis/core/rest/support/MultipartColorRamp';
import {arcGisObjectRefs, hasValue, jsObjectRefs} from './geoBlazor';
import {buildDotNetAlgorithmicColorRamp, buildJsAlgorithmicColorRamp} from './algorithmicColorRamp';
export function buildJsMultipartColorRamp(dotNetObject: any): any {
    const jsMultipartColorRamp = new MultipartColorRamp();
    if (hasValue(dotNetObject.colorRamps)) {
        jsMultipartColorRamp.colorRamps = dotNetObject.colorRamps.map(buildJsAlgorithmicColorRamp) as any;
    }

    jsObjectRefs[dotNetObject.id] = jsMultipartColorRamp;
    arcGisObjectRefs[dotNetObject.id] = jsMultipartColorRamp;

    return jsMultipartColorRamp;
}

export function buildDotNetMultipartColorRamp(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetMultipartColorRamp: any = {
        jsComponentReference: DotNet.createJSObjectReference(jsObject)
    };
    if (hasValue(jsObject.colorRamps)) {
        dotNetMultipartColorRamp.colorRamps = jsObject.colorRamps.map(i => buildDotNetAlgorithmicColorRamp(i));
    }
    if (hasValue(jsObject.type)) {
        dotNetMultipartColorRamp.type = jsObject.type;
    }

    if (Object.values(arcGisObjectRefs).includes(jsObject)) {
        for (const k of Object.keys(arcGisObjectRefs)) {
            if (arcGisObjectRefs[k] === jsObject) {
                dotNetMultipartColorRamp.id = k;
                break;
            }
        }
    }

    return dotNetMultipartColorRamp;
}
