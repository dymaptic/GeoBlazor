import { buildDotNetColorBreakGenerated } from './colorBreak.gb';
import { buildJsColorBreakGenerated } from './colorBreak.gb';
import { hasValue } from './geoBlazor';

import Color from '@arcgis/core/Color';

// Breaks are plain objects, so ArcGIS never autocasts their `color`. ClassedColorSlider.getPropsForStop passes it to
// `Color.fromString` unless it is already a `Color`, which throws on the RGBA array a MapColor serializes to.
export function buildDotNetColorBreak(jsObject: any): any {
    const dotNetColorBreak = buildDotNetColorBreakGenerated(jsObject);

    if (jsObject?.color instanceof Color) {
        dotNetColorBreak.color = jsObject.color.toRgba();
    }

    return dotNetColorBreak;
}

export function buildJsColorBreak(dotNetObject: any): any {
    const jsColorBreak = buildJsColorBreakGenerated(dotNetObject);

    if (hasValue(jsColorBreak?.color)) {
        jsColorBreak.color = new Color(jsColorBreak.color);
    }

    return jsColorBreak;
}
