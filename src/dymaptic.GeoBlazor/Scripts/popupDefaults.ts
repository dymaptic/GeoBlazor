// Makes a view's own `popup` follow the default-template switch the page declared on its popup.
//
// In V5 the popup a page declares is the `<arcgis-popup>` map component, and `View.openPopup(...)` does not use it:
// PopupView builds its own Popup from the view's `popup` property — an empty object until the first open — and
// resolves a selected feature's template with `getEffectivePopupTemplate(popup.defaultPopupTemplateEnabled)`. A switch
// declared on the element therefore never reached a programmatic open. A graphic opened from C# with no template of
// its own then resolved to no template at all and the popup rendered blank, while a click on the same feature
// rendered its content, because the click path does go through the element.
//
// V4 wrapped the `Popup` widget itself, so `defaultPopupTemplateEnabled` lived on the very Popup that `openPopup` used.
//
// Reading the element when the open happens, rather than copying the value when the widget is built, keeps the two in
// step with no lifecycle hooks: a parameter change after render and a `SetDefaultPopupTemplateEnabled` call both write
// the element, a removed widget leaves no element to read, and a build that is discarded before it registers cannot
// leave a value behind either.
//
// The module only ever takes back a value it changed itself, so a popup a page enabled some other way keeps it.
//
// No imports on purpose: `Scripts/__tests__/popupDefaults.test.ts` loads this file directly and runs it on Node with
// type stripping and no ArcGIS SDK, and a module that pulled in the SDK could not be loaded there. `document` is only
// reached from `declaredPopupElementFor`, which the tests drive with a stand-in.

export type PopupDefaultsTarget = {
    popup?: { defaultPopupTemplateEnabled?: boolean } | null;
} | null | undefined;

export type DeclaredPopupElement = {
    defaultPopupTemplateEnabled?: boolean;
    isConnected?: boolean;
} | null | undefined;

// The views whose popup this module turned on, so a declaration that goes away takes only its own value back. Keyed by
// the view rather than by the popup object: ArcGIS replaces `view.popup` with a new Popup on the first open, so an
// entry on the object it replaced would be lost. The view lives as long as its map element, so nothing has to be
// cleaned up.
const declaredByThisModule = new WeakSet<object>();

/**
 * Applies the switch the page's declared `<arcgis-popup>` element carries to the `popup` object
 * `View.openPopup(...)` reads. A declaration that goes away takes back the value this module set for it; a popup the
 * module never enabled keeps whatever it had.
 * @param view The view whose `popup` the programmatic open will use.
 * @param popupElement The `<arcgis-popup>` element the page declared on that view's map, if it has one.
 */
export function syncDeclaredPopupDefaults(
    view: PopupDefaultsTarget,
    popupElement: DeclaredPopupElement): void {
    if (view === null || view === undefined) return;

    const popup = view.popup;

    if (popup === null || popup === undefined) return;

    if (popupElement?.defaultPopupTemplateEnabled === true) {
        // Already enabled independently: record nothing, so taking the declaration away leaves it alone.
        if (popup.defaultPopupTemplateEnabled !== true) {
            popup.defaultPopupTemplateEnabled = true;
            declaredByThisModule.add(view);
        }

        return;
    }

    if (declaredByThisModule.has(view)) {
        popup.defaultPopupTemplateEnabled = false;
        declaredByThisModule.delete(view);
    }
}

/**
 * Finds the popup a page declared on the map element a view belongs to. The map component keeps it in its `popup`
 * slot, which it exposes as `popupElement`; the view does not, which is the whole reason this module exists.
 * @param viewId The GeoBlazor id the view's `<arcgis-map>` or `<arcgis-scene>` element is rendered under.
 * @returns The declared popup element, or null when the page declares none.
 */
export function declaredPopupElementFor(viewId: string | null | undefined): DeclaredPopupElement {
    if (viewId === null || viewId === undefined) return null;

    const mapElement = document.getElementById(`map-container-${viewId}`) as any;

    if (mapElement === null || mapElement === undefined) return null;

    // The map component caches the first element its popup slot handed it, and its slot handler only clears that cache
    // when the slot empties, so a different widget taking the slot leaves the cache pointing at the old element. Trust
    // the cache only while that element is still in the document and still occupies the popup slot, and otherwise ask
    // the slot for what is there now. The slot is named rather than assumed, and only a direct child counts: a popup
    // placed elsewhere on the view is a corner overlay, and one nested in another widget is not on the map's slot at
    // all, so neither is the popup `View.openPopup(...)` uses.
    const cached = mapElement.popupElement;

    // Still this map's own direct child, still in the popup slot: the cache describes the current declaration. An
    // element moved under another map, or out of the slot, does not.
    if (cached?.isConnected === true
        && cached.parentElement === mapElement
        && cached.getAttribute?.('slot') === 'popup') {
        return cached;
    }

    return mapElement.querySelector(':scope > arcgis-popup[slot="popup"]') ?? null;
}
