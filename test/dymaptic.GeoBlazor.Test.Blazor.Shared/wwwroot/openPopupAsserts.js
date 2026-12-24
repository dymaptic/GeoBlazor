// Asserts what ArcGIS itself did with a popup opened from C#.
//
// A plain-string Popup content is the one case where the string is the content, not serialized JSON. When it was
// misread as JSON, view.openPopup() rejected inside the JavaScript bridge and no popup appeared, so the only
// evidence is the state of the ArcGIS popup object.
import { arcGisObjectRefs, deepTextContent } from './testRunner.js';

const MAX_ATTEMPTS = 100;
const ATTEMPT_DELAY_MS = 100;

export async function assertOpenPopupShowsText(methodName, viewId, expectedText) {
    const view = arcGisObjectRefs[viewId];
    if (!view) {
        throw new Error(`No ArcGIS view registered for ${viewId}`);
    }

    let popup = null;
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        popup = view.popup;
        if (popup?.visible) {
            break;
        }
        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }

    if (!popup?.visible) {
        throw new Error('view.popup is not visible: OpenPopup never opened a popup.');
    }

    if (popup.content === expectedText) {
        return;
    }

    // ArcGIS may autocast the value into one or more content elements. Read what the popup actually renders in
    // that case, rather than the shape it stored.
    const root = document.getElementById(methodName) ?? document.body;
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        if (deepTextContent(root).includes(expectedText)) {
            return;
        }
        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }

    throw new Error(`The open popup does not show '${expectedText}'; it holds ${JSON.stringify(popup.content)}.`);
}

// The feature the popup shows must be the graphic a C# call changed. A read-back that reused the previous selected
// feature's Id sent SetPopupTemplate to a graphic the popup no longer showed, so the visible feature kept its template.
export async function assertSelectedFeatureTemplateTitle(methodName, viewId, expectedName, expectedTitle) {
    const view = arcGisObjectRefs[viewId];
    if (!view) {
        throw new Error(`No ArcGIS view registered for ${viewId}`);
    }

    let feature = null;
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        // the declared popup component, which a slotted PopupWidget is, rather than the view's core popup
        feature = document.querySelector(`#${methodName} arcgis-popup`)?.selectedFeature
            ?? document.querySelector('arcgis-popup')?.selectedFeature;
        if (feature?.attributes?.name === expectedName && feature.popupTemplate?.title === expectedTitle) {
            return;
        }
        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }

    throw new Error(`The popup shows '${feature?.attributes?.name}' with the title `
        + `'${feature?.popupTemplate?.title}', not '${expectedName}' with '${expectedTitle}'.`);
}
