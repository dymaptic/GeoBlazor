import { buildDotNetDimensionGenerated } from './dimension.gb';
import { buildJsDimensionGenerated } from './dimension.gb';
import { hasValue } from './geoBlazor';

// GeoBlazor maps every ArcGIS `number | string` size property (Column.width, MapFont.size, TextSymbol.haloSize and
// dozens more) to the C# `Dimension` class, whose converters read and write the raw value ("200px", 200). The
// generated functions below serve the unrelated ArcGIS Dimension *record* shape, so feeding them a raw number or
// string produced `{}` and the C# read then threw "DimensionToPixelsConverter read too much or not
// enough". Raw values pass straight through; objects keep using the generated builders.
export function buildDotNetDimension(jsObject: any): any {
    if (!hasValue(jsObject) || typeof jsObject === 'number' || typeof jsObject === 'string') {
        return jsObject;
    }

    return buildDotNetDimensionGenerated(jsObject);
}

export function buildJsDimension(dotNetObject: any): any {
    if (!hasValue(dotNetObject) || typeof dotNetObject === 'number' || typeof dotNetObject === 'string') {
        return dotNetObject;
    }

    return buildJsDimensionGenerated(dotNetObject);
}
