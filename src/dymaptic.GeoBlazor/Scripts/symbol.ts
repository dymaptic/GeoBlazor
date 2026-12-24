
// override generated code in this file
import CIMSymbol from '@arcgis/core/symbols/CIMSymbol';
import CIMSymbolWrapper from './cIMSymbol';
import {buildDotNetSimpleMarkerSymbol, buildJsSimpleMarkerSymbol} from './simpleMarkerSymbol';
import {buildDotNetSimpleLineSymbol, buildJsSimpleLineSymbol} from './simpleLineSymbol';
import {buildDotNetPictureMarkerSymbol, buildJsPictureMarkerSymbol} from './pictureMarkerSymbol';
import {buildDotNetPictureFillSymbol, buildJsPictureFillSymbol} from './pictureFillSymbol';
import {buildDotNetSimpleFillSymbol, buildJsSimpleFillSymbol} from './simpleFillSymbol';
import {buildDotNetTextSymbol, buildJsTextSymbol} from './textSymbol';
import {buildDotNetWebStyleSymbol, buildJsWebStyleSymbol} from './webStyleSymbol';
import {hasValue, arcGisObjectRefs, jsObjectRefs, removeCircularReferences, sanitize} from './geoBlazor';

export function buildJsSymbol(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }
    switch (dotNetObject?.type) {
        case 'simple-marker':
            return buildJsSimpleMarkerSymbol(dotNetObject);
        case 'simple-line':
            return buildJsSimpleLineSymbol(dotNetObject);
        case 'picture-marker':
            return buildJsPictureMarkerSymbol(dotNetObject);
        case 'picture-fill':
            return buildJsPictureFillSymbol(dotNetObject);
        case 'simple-fill':
            return buildJsSimpleFillSymbol(dotNetObject);
        case 'text':
            return buildJsTextSymbol(dotNetObject);
        case 'web-style':
            return buildJsWebStyleSymbol(dotNetObject, layerId, viewId);
        case 'cim':
            return buildJsCIMSymbolFromData(dotNetObject);
        default:
            return sanitize(dotNetObject);
    }
}

export function buildDotNetSymbol(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }
    switch (jsObject.type) {
        case 'picture-fill':
            return buildDotNetPictureFillSymbol(jsObject);
        case 'picture-marker':
            return buildDotNetPictureMarkerSymbol(jsObject);
        case 'simple-fill':
            return buildDotNetSimpleFillSymbol(jsObject);
        case 'simple-line':
            return buildDotNetSimpleLineSymbol(jsObject);
        case 'simple-marker':
            return buildDotNetSimpleMarkerSymbol(jsObject);
        case 'text':
            return buildDotNetTextSymbol(jsObject);
        case 'web-style':
            return buildDotNetWebStyleSymbol(jsObject);
        default:
            return removeCircularReferences(jsObject);
    }
}

/**
 * Fetches the symbol a WebStyleSymbol points at. A 'cim' result is built with its own builder, because
 * buildDotNetSymbol has no 'cim' case and would fall through to a CIMSymbolReference payload that C#
 * cannot read back as a Symbol.
 */
export async function fetchSymbolFromWebStyleSymbol(webStyleSymbolId: string, options: any): Promise<any> {
    if (!hasValue(webStyleSymbolId) || !Object.prototype.hasOwnProperty.call(arcGisObjectRefs, webStyleSymbolId)) {
        return null;
    }

    const webStyleSymbol = arcGisObjectRefs[webStyleSymbolId];

    const jsSymbol = await webStyleSymbol.fetchSymbol(options);
    if (!hasValue(jsSymbol)) {
        return null;
    }

    if (jsSymbol.type === 'cim') {
        const {buildDotNetCIMSymbol} = await import('./cIMSymbol');
        return await buildDotNetCIMSymbol(jsSymbol);
    }

    return buildDotNetSymbol(jsSymbol);
}

// A CIM symbol is its CIM JSON payload, so it is the one symbol type whose instance can be built here without a
// module load: `data` is a plain CIMSymbolReference object, and the C# records serialized already carry it
// verbatim. buildJsCIMSymbol is async (its data tree loads a module per level), and this dispatcher is sync at
// every one of its call sites, so it cannot be awaited from here.
//
// Building the real instance matters for more than painting. Without this arm the symbol took the sanitize
// branch, which hands ArcGIS a plain object; ArcGIS autocasts that into a symbol instance of its own, so nothing
// was registered under the C# component's id and a later SetData had no live object to reach.
function buildJsCIMSymbolFromData(dotNetObject: any): any {
    // sanitize strips the GeoBlazor bookkeeping every nested record carries - id, viewId - which is not part of a CIM
    // document. A nested record's layerId is null unless the caller set one, so sanitize's layer resolution has
    // nothing to substitute inside the payload, and taking only `data` drops the top-level one.
    const sanitized = sanitize(dotNetObject);
    const jsSymbol = new CIMSymbol({data: hasValue(sanitized.data) ? sanitized.data : null});

    if (hasValue(dotNetObject.id)) {
        // The wrapper, not the bare symbol: CIMSymbol.SetData reaches the live symbol through the component-level
        // property path, and an object with no setProperty left that call with nothing to do.
        const wrapper = new CIMSymbolWrapper(jsSymbol);
        wrapper.geoBlazorId = dotNetObject.id;
        jsObjectRefs[dotNetObject.id] = wrapper;
        arcGisObjectRefs[dotNetObject.id] = jsSymbol;
    }

    return jsSymbol;
}
