import { arcGisObjectRefs, dotNetRefs, hasValue, resolveRelativeUrls } from './geoBlazor';
import { buildDotNetCustomContentGenerated } from './customContent.gb';

// ArcGIS holds the creator as a function, a string, a widget, or an element, and the generated builder can express
// only the string and element arms. For the rest it writes an empty object, which .NET reads as an attempt at the
// function arm of the creator union, and that arm cannot be deserialized, so the whole layer fails to read back.
// The creator the application supplied is already on the .NET component, so an empty one is left off the wire.
export function buildDotNetCustomContent(jsObject: any): any {
    const dotNetCustomContent: any = buildDotNetCustomContentGenerated(jsObject);

    if (hasValue(dotNetCustomContent?.creator) && Object.keys(dotNetCustomContent.creator).length === 0) {
        delete dotNetCustomContent.creator;
    }

    return dotNetCustomContent;
}

export async function buildJsCustomContent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCustomContentGenerated } = await import('./customContent.gb');
    const jsCustomContent = await buildJsCustomContentGenerated(dotNetObject, layerId, viewId);

    if (!hasValue(jsCustomContent)) {
        return jsCustomContent;
    }

    const arms = readCreatorArms(dotNetObject);

    // A <Widget> declared as a child is the markup form of a creator that returns a widget, which ArcGIS
    // documents and its runtime honors even though its TypeScript declarations omit the widget arm. Hand over
    // the widget's own JS object, and fall back to its rendered element for container-based widgets.
    if (hasValue(arms.widgetId)) {
        jsCustomContent.creator = resolveWidget(arms.widgetId!) ?? jsCustomContent.creator;
    } else if (hasValue(arms.contentString)) {
        // resolveRelativeUrls keeps a relative image or link inside created markup pointing at the right host.
        jsCustomContent.creator = resolveRelativeUrls(arms.contentString!);
    } else if (hasValue(arms.elementReferenceId)) {
        jsCustomContent.creator = document.querySelector(`[_bl_${arms.elementReferenceId}]`)
            ?? jsCustomContent.creator;
    }

    // The function arm of the creator union crosses as `true`, because a union writes its arm's value and a
    // delegate has none, so the callback goes through this component's own .NET reference instead of the
    // union's. On the protobuf path that reference is absent and the view hands it over on request.
    if (arms.hasFunction) {
        jsCustomContent.creator = async (event) => {
            const { buildSerializedPopupTemplateCreatorEvent } = await import('./popupTemplateCreatorEvent');
            const contentRef = hasValue(dotNetObject.dotNetComponentReference)
                ? dotNetObject.dotNetComponentReference
                : await getContentRef(dotNetObject.id, viewId);

            if (!hasValue(contentRef)) return null;

            const created = await contentRef.invokeMethodAsync('OnJsCreatorFunction',
                buildSerializedPopupTemplateCreatorEvent(event, layerId, viewId));

            return typeof created === 'string' ? resolveRelativeUrls(created) : created;
        };
    }

    return jsCustomContent;
}

// CustomContent.creator is a union, and it reaches JavaScript in one of two wire shapes. The JSON path sends the
// component's own properties: `creatorWidgetId` for a declared <Widget> child, and `creator === true` for a
// function. The protobuf path (Graphic -> PopupTemplate -> Content) sends the flatter PopupTemplateContent record
// instead, whose `widgetId`, `contentString`, `elementReferenceId`, and `hasContentFunction` carry the same arms.
// Reading both here is what routes a creator that arrived through the protobuf channel.
function readCreatorArms(dotNetObject: any): {
    hasFunction: boolean,
    widgetId: string | null,
    contentString: string | null,
    elementReferenceId: string | null
} {
    const creator: any = dotNetObject.creator;

    // A plain string creator - the `<CustomContent Creator="<b>text</b>" />` markup form - crosses as the string
    // itself on the JSON path, not wrapped in an object, so it belongs to the same arm as `contentString`. Without
    // this the generated builder dropped it and ArcGIS received a CustomContent with no creator at all.
    const creatorString: string | null = typeof creator === 'string' ? creator : null;

    return {
        hasFunction: creator === true || creator?.hasContentFunction === true,
        widgetId: dotNetObject.creatorWidgetId ?? creator?.widgetId ?? null,
        contentString: creator?.contentString ?? creatorString ?? null,
        elementReferenceId: creator?.elementReferenceId ?? null
    };
}

// A component's own DotNetObjectReference rides along on the JSON path only, so ask the view for the content
// component's reference, the way popupTemplate.ts asks it for a popup template's.
async function getContentRef(contentId: string | null, viewId: string | null): Promise<any> {
    if (!hasValue(contentId) || !hasValue(viewId) || !arcGisObjectRefs.hasOwnProperty(viewId!)) {
        return null;
    }

    if (hasValue(dotNetRefs[contentId!])) {
        return dotNetRefs[contentId!];
    }

    const viewRef: any = dotNetRefs[viewId!];
    if (!hasValue(viewRef)) {
        return null;
    }

    const contentRef = await viewRef.invokeMethodAsync('GetDotNetPopupContentObjectReference', contentId);
    if (hasValue(contentRef)) {
        dotNetRefs[contentId!] = contentRef;
    }

    return contentRef;
}

function resolveWidget(widgetId: string): any {
    if (hasValue(arcGisObjectRefs[widgetId])) {
        return arcGisObjectRefs[widgetId];
    }

    return document.getElementById(`widget-component-${widgetId}`)
        ?? document.getElementById(`widget-container-${widgetId}`);
}
