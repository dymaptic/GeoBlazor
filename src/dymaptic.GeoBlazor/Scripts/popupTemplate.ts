// override generated code in this file
import PopupTemplate from '@arcgis/core/PopupTemplate';
import {
    actionHandlers,
    arcGisObjectRefs,
    dotNetRefs,
    hasValue,
    jsObjectRefs,
    popupTemplateRefs,
    resolveRelativeUrls
} from './geoBlazor';
import {buildJsIContent} from './iContent';
import {buildJsFieldInfo} from './fieldInfo';
import {buildJsLayerOptions} from './layerOptions';
import {buildDotNetActionBase, buildJsActionBase} from './actionBase';
import * as reactiveUtils from '@arcgis/core/core/reactiveUtils';
import {buildJsPopupExpressionInfo} from './popupExpressionInfo';

export function buildJsPopupTemplate(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    const properties: any = {};
    // PopupTemplate.content arrives in one of two wire shapes, depending on the owner:
    // 1. A plain IContent[] array, when the whole component tree is serialized as JSON by
    //    MapComponentConverter (Layers, Sublayers, Search widgets/sources, TrackInfo, ...).
    // 2. A PopupTemplateContent wrapper record
    //    { contentCollection: Content[], contentString, elementReferenceId, hasContentFunction, widgetId },
    //    when the owner sends the template through the protobuf channel (Graphic, AttributeBinsGraphic).
    const content = dotNetObject.content;
    if (Array.isArray(content)) {
        if (content.length > 0) {
            properties.content = buildJsContentCollection(content, layerId, viewId);
        }
    } else if (typeof content === 'string') {
        properties.content = resolveRelativeUrls(content);
    } else if (hasValue(content)) {
        // ArcGIS assigns whatever `content` resolves to, so the arm's VALUE has to be selected here. The
        // wrapper reaches JS as an object carrying one field per union arm, and the protobuf channel sends
        // PopupTemplateContentSerializationRecord instead, hence the two naming families below.
        if (hasValue(content.popupTemplateContentString)) {
            properties.content = resolveRelativeUrls(content.popupTemplateContentString);
        } else if (hasValue(content.popupTemplateContentContentCollection)
            && content.popupTemplateContentContentCollection.length > 0) {
            properties.content = buildJsContentCollection(content.popupTemplateContentContentCollection, layerId,
                viewId);
        } else if (hasValue(content.popupTemplateContentElementReference)) {
            properties.content = resolveElementReference(content.popupTemplateContentElementReference);
        } else if (hasValue(content.contentCollection) && content.contentCollection.length > 0) {
            properties.content = buildJsContentCollection(content.contentCollection, layerId, viewId);
        } else if (hasValue(content.contentString)) {
            properties.content = resolveRelativeUrls(content.contentString);
        } else if (hasValue(content.elementReferenceId)) {
            properties.content = document.querySelector(`[_bl_${content.elementReferenceId}]`);
        } else if (hasValue(content.gb_element_ref_id) || hasValue(content.__internalId)) {
            // The ElementReference converter's own shape, when the JSON path flattens the union to the element.
            properties.content = resolveElementReference(content);
        }
    }
    if (!hasValue(properties.content) && hasValue(dotNetObject.stringContent)) {
        // StringContent is normally mapped to Content in OnParametersSet, which never runs for a
        // PopupTemplate constructed in C# code rather than rendered as markup.
        properties.content = dotNetObject.stringContent;
    }
    if (!hasValue(properties.content)
        && hasValue(dotNetObject.hasContentFunction) && dotNetObject.hasContentFunction) {
        properties.content = async (event) => {
            const popupRef = await getPopupRef(dotNetObject.id, viewId);
            if (!hasValue(popupRef)) return null;
            const { buildSerializedPopupTemplateCreatorEvent } = await import('./popupTemplateCreatorEvent');
            // PopupTemplateContentResolved crosses as its arm's value: the content elements or a string.
            const resolved: any | null = await popupRef.invokeMethodAsync('OnJsContentFunction',
                buildSerializedPopupTemplateCreatorEvent(event, layerId, viewId));
            return Array.isArray(resolved)
                ? await Promise.all(resolved.map(r => buildJsIContent(r, layerId, viewId)))
                : resolved;
        };
    }
    if (hasValue(dotNetObject.expressionInfos)) {
        properties.expressionInfos = dotNetObject.expressionInfos.map(i => buildJsPopupExpressionInfo(i)) as any;
    }
    if (hasValue(dotNetObject.fieldInfos)) {
        properties.fieldInfos = dotNetObject.fieldInfos.map(i => buildJsFieldInfo(i)) as any;
    }
    if (hasValue(dotNetObject.layerOptions)) {
        properties.layerOptions = buildJsLayerOptions(dotNetObject.layerOptions) as any;
    }

    if (hasValue(dotNetObject.actions)) {
        properties.actions = dotNetObject.actions.map(buildJsActionBase) as any;

        // Only templates that declare actions get a handler: every handler attaches to the single
        // shared view.popup, so wiring templates without actions would make one template's
        // OnTriggerAction fire for actions clicked in another layer's popup.
        // view.popup can be null early in view creation, so reach it with optional chaining.
        if (hasValue(viewId)) {
            const view = arcGisObjectRefs[viewId!];
            if (hasValue(view)) {
                if (!hasValue(view.popup?.on)) {
                    reactiveUtils.once(() => hasValue(view.popup?.on))
                        .then(() => {
                            setTriggerActionHandlers(dotNetObject, view, viewId);
                        });
                } else {
                    setTriggerActionHandlers(dotNetObject, view, viewId);
                }
            }
        }
    }
    if (hasValue(dotNetObject.lastEditInfoEnabled)) {
        properties.lastEditInfoEnabled = dotNetObject.lastEditInfoEnabled;
    }
    if (hasValue(dotNetObject.outFields)) {
        properties.outFields = dotNetObject.outFields;
    }
    if (hasValue(dotNetObject.overwriteActions)) {
        properties.overwriteActions = dotNetObject.overwriteActions;
    }
    if (hasValue(dotNetObject.returnGeometry)) {
        properties.returnGeometry = dotNetObject.returnGeometry;
    }
    if (hasValue(dotNetObject.title)) {
        // A bare string when the JSON path flattens the union, otherwise the wrapper object carrying the
        // resolved arm, whose VALUE is what ArcGIS takes.
        const title = dotNetObject.title;
        if (typeof title === 'string') {
            properties.title = title;
        } else if (hasValue(title.popupTemplateTitlePopupTemplateTitleResolved)) {
            properties.title = title.popupTemplateTitlePopupTemplateTitleResolved;
        }
    }
    if (!hasValue(properties.title)
        && hasValue(dotNetObject.hasTitleFunction) && dotNetObject.hasTitleFunction) {
        properties.title = async (event) => {
            const popupRef = await getPopupRef(dotNetObject.id, viewId);
            if (!hasValue(popupRef)) return null;
            const { buildSerializedPopupTemplateCreatorEvent } = await import('./popupTemplateCreatorEvent');
            // PopupTemplateTitleResolved crosses as its arm's value: the string.
            const resolved: any | null = await popupRef.invokeMethodAsync('OnJsTitleFunction',
                buildSerializedPopupTemplateCreatorEvent(event, layerId, viewId));

            return typeof resolved === 'string' ? resolved : (resolved?.text ?? null);
        };
    }

    const jsPopupTemplate = new PopupTemplate(properties);

    if (properties.content instanceof Promise) {
        // Once the content resolves, hand ArcGIS the array itself, so reading the template back returns the content
        // elements rather than the pending Promise. Skip it if something replaced the content in the meantime.
        const pendingContent = properties.content;
        pendingContent.then(resolved => {
            if (jsPopupTemplate.content === pendingContent) {
                jsPopupTemplate.content = resolved;
            }
        });
    }

    jsObjectRefs[dotNetObject.id] = jsPopupTemplate;
    arcGisObjectRefs[dotNetObject.id] = jsPopupTemplate;
    popupTemplateRefs[dotNetObject.id] = jsPopupTemplate;

    return jsPopupTemplate;
}

export async function buildDotNetPopupTemplate(jsObject: any): Promise<any> {
    const {buildDotNetPopupTemplateGenerated} = await import('./popupTemplate.gb');
    const result = await buildDotNetPopupTemplateGenerated(jsObject);
    if (typeof jsObject.content === 'string') {
        result.stringContent = jsObject.content;
    } else if (Array.isArray(jsObject.content)) {
        const { buildDotNetIContent } = await import('./iContent');
        // buildDotNetIContent is async; map() yields an array of Promises that must be awaited,
        // otherwise the unresolved Promises serialize to `{}` (no `type` discriminator) and the
        // C# IReadOnlyList<IContent> polymorphic converter fails to materialize the content items.
        result.content = await Promise.all(jsObject.content.map(i => buildDotNetIContent(i)));
    }

    return result;
}

// Some content builders are async (CustomContent resolves its creator), and an unresolved Promise inside the array is
// rejected by ArcGIS as an invalid content element. PopupTemplate.content accepts a Promise of the whole array, which
// keeps this builder synchronous for its many synchronous callers, such as buildJsGraphic.
function buildJsContentCollection(items: any[], layerId: string | null, viewId: string | null): any {
    const built = items.map(c => buildJsIContent(c, layerId, viewId));

    return built.some(c => c instanceof Promise)
        ? Promise.all(built)
        : built;
}

// An ElementReference reaches JS through the ElementReference converter as { gb_element_ref_id, __internalId },
// and ArcGIS wants the DOM element it names.
function resolveElementReference(reference: any): any {
    if (!hasValue(reference)) {
        return null;
    }

    const referenceId = typeof reference === 'string'
        ? reference
        : (reference.gb_element_ref_id ?? reference.__internalId ?? reference.id);

    return hasValue(referenceId)
        ? document.querySelector(`[_bl_${referenceId}]`)
        : null;
}

function setTriggerActionHandlers(dotNetObject, view, viewId) {
    if (actionHandlers.hasOwnProperty(dotNetObject.id)) {
        actionHandlers[dotNetObject.id].remove();
        delete actionHandlers[dotNetObject.id];
    }

    const handler = view.popup.on('trigger-action', async (evt: any) => {
        // Notify each individual action's .NET reference (legacy ActionButton.CallbackFunction path).
        // A missing action ref must NOT abort the handler - the callback may instead live on the
        // PopupTemplate (OnTriggerAction), which is invoked via popupRef below.
        for (let i = 0; i < (dotNetObject.actions?.length ?? 0); i++) {
            const dnAction = dotNetObject.actions[i];
            const actionRef = await getActionRef(dnAction.id, viewId);
            if (hasValue(actionRef)) {
                await actionRef.invokeMethodAsync('OnJsTriggerAction', {
                    action: await buildDotNetActionBase(evt.action)
                });
            }
        }
        const popupRef = await getPopupRef(dotNetObject.id, viewId);
        if (!hasValue(popupRef)) return;
        await popupRef.invokeMethodAsync('OnJsTriggerAction', {
            action: await buildDotNetActionBase(evt.action)
        });
    });

    actionHandlers[dotNetObject.id] = handler;
}

async function getPopupRef(popupId, viewId) {
    if (viewId === null || !arcGisObjectRefs.hasOwnProperty(viewId)) {
        return null;
    }
    const viewRef = dotNetRefs[viewId];
    let popupRef = dotNetRefs[popupId];
    if (!hasValue(popupRef)) {
        popupRef = await viewRef.invokeMethodAsync('GetDotNetPopupTemplateObjectReference', popupId);
        if (hasValue(popupRef)) {
            dotNetRefs[popupId] = popupRef;
        }
    }

    return popupRef;
}

async function getActionRef(actionId, viewId) {
    if (viewId === null || !arcGisObjectRefs.hasOwnProperty(viewId)) {
        return null;
    }
    const viewRef = dotNetRefs[viewId];
    let actionRef = dotNetRefs[actionId];
    if (!hasValue(actionRef)) {
        actionRef = await viewRef.invokeMethodAsync('GetDotNetActionObjectReference', actionId);
        if (hasValue(actionRef)) {
            dotNetRefs[actionId] = actionRef;
        }
    }

    return actionRef;
}
