import { buildJsTextContentGenerated } from './textContent.gb';
import { buildDotNetTextContentGenerated } from './textContent.gb';
import { resolveRelativeUrls } from './geoBlazor';

export function buildDotNetTextContent(jsObject: any): any {
    return buildDotNetTextContentGenerated(jsObject);
}

export function buildJsTextContent(dotNetObject: any): any {
    const jsTextContent = buildJsTextContentGenerated(dotNetObject);

    // ArcGIS sanitizes the text as HTML, which blanks a relative image or link URL.
    if (typeof jsTextContent?.text === 'string') {
        jsTextContent.text = resolveRelativeUrls(jsTextContent.text);
    }

    return jsTextContent;
}
