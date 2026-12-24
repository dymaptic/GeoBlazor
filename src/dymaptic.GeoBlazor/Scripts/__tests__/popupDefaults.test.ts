// Unit tests for reading a declared popup's default-template switch where a programmatic open needs it. No ArcGIS SDK
// and no browser: a plain object stands in for the view, and `document` is a stand-in map element.
//
// Runs under `npm test` with the other Scripts tests (Node 24 strips the type annotations itself).
//
// The first test is the regression guard for the "GeoJSON Styles" sample: a `<PopupWidget
// DefaultPopupTemplateEnabled="true">` page opens a popup from C# with a graphic that carries no template of its own,
// and the view's `popup` — the object PopupView reads the switch from — has to know about the declaration, or the popup
// renders blank.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { declaredPopupElementFor, syncDeclaredPopupDefaults } from '../popupDefaults.ts';

test('the declaration reaches the empty popup object a view starts with', () => {
    // View.popup is `{}` until something opens it, and PopupView copies that object into the Popup it creates.
    const view = { popup: {} as { defaultPopupTemplateEnabled?: boolean } };

    syncDeclaredPopupDefaults(view, { defaultPopupTemplateEnabled: true });

    assert.equal(view.popup.defaultPopupTemplateEnabled, true,
        'without this flag the popup cannot resolve a layer default template and opens blank');
});

test('an already-open popup takes the switch directly', () => {
    const view = { popup: { defaultPopupTemplateEnabled: false } };

    syncDeclaredPopupDefaults(view, { defaultPopupTemplateEnabled: true });

    assert.equal(view.popup.defaultPopupTemplateEnabled, true);
});

test('a widget removed since the last open drops the declaration', () => {
    const view = { popup: {} as { defaultPopupTemplateEnabled?: boolean } };
    syncDeclaredPopupDefaults(view, { defaultPopupTemplateEnabled: true });

    // What the map element reports once its popup slot is empty.
    syncDeclaredPopupDefaults(view, null);

    assert.equal(view.popup.defaultPopupTemplateEnabled, false,
        'the view popup outlives its widget, so a removed declaration must not keep applying');
});

test('a popup this module never set keeps its own value', () => {
    // A page that configured the view's popup some other way, and a page with no declared widget at all.
    const view = { popup: { defaultPopupTemplateEnabled: true } };

    syncDeclaredPopupDefaults(view, null);
    syncDeclaredPopupDefaults(view, { defaultPopupTemplateEnabled: false });

    assert.equal(view.popup.defaultPopupTemplateEnabled, true,
        'only a value this module wrote may be taken back');
});

test('ownership survives ArcGIS replacing the view popup on the first open', () => {
    const view: any = { popup: {} };
    syncDeclaredPopupDefaults(view, { defaultPopupTemplateEnabled: true });

    // PopupView copies the view's `popup` object into the Popup it creates, then swaps it in.
    view.popup = { defaultPopupTemplateEnabled: true };

    syncDeclaredPopupDefaults(view, null);

    assert.equal(view.popup.defaultPopupTemplateEnabled, false,
        'the declaration was this module\'s, so the replacement popup must give it back too');
});

test('a declaration does not claim a popup that was already enabled', () => {
    const view = { popup: { defaultPopupTemplateEnabled: true } };

    syncDeclaredPopupDefaults(view, { defaultPopupTemplateEnabled: true });
    syncDeclaredPopupDefaults(view, null);

    assert.equal(view.popup.defaultPopupTemplateEnabled, true,
        'the page enabled this itself, so removing a widget must not disable it');
});

test('a declaration that changes to false takes back the value this module set', () => {
    const view = { popup: {} as { defaultPopupTemplateEnabled?: boolean } };
    syncDeclaredPopupDefaults(view, { defaultPopupTemplateEnabled: true });

    // The page changed the parameter after render; the element now says false.
    syncDeclaredPopupDefaults(view, { defaultPopupTemplateEnabled: false });

    assert.equal(view.popup.defaultPopupTemplateEnabled, false);
});

test('a view without a popup is ignored rather than throwing', () => {
    syncDeclaredPopupDefaults({}, { defaultPopupTemplateEnabled: true });
    syncDeclaredPopupDefaults({ popup: null }, { defaultPopupTemplateEnabled: true });
    syncDeclaredPopupDefaults(null, { defaultPopupTemplateEnabled: true });
    syncDeclaredPopupDefaults(undefined, { defaultPopupTemplateEnabled: true });
});

test('the declared element is read from the map element the view renders under', () => {
    const previous = (globalThis as any).document;
    const connected: any = {
        defaultPopupTemplateEnabled: true,
        isConnected: true,
        getAttribute: (name: string): string | null => (name === 'slot' ? 'popup' : null)
    };
    const replacement = {
        defaultPopupTemplateEnabled: false,
        isConnected: true,
        getAttribute: (name: string): string | null => (name === 'slot' ? 'popup' : null)
    };
    const cornerPopup = { defaultPopupTemplateEnabled: false, isConnected: true };
    const mapElements: Record<string, any> = {
        'map-container-view-id': {
            popupElement: connected,
            querySelector: (selector: string): any => {
                if (selector !== ':scope > arcgis-popup[slot="popup"]') return null;

                return replacement;
            },
            cornerPopup
        }
    };

    connected.parentElement = mapElements['map-container-view-id'];

    (globalThis as any).document = {
        getElementById: (id: string): any => mapElements[id] ?? null
    };

    try {
        assert.equal(declaredPopupElementFor('view-id'), connected, 'the live element the map caches is the declaration');
        assert.equal(declaredPopupElementFor('other-id'), null, 'a view with no map element declares nothing');
        assert.equal(declaredPopupElementFor(null), null);
        assert.equal(declaredPopupElementFor(undefined), null);

        // The widget was replaced: the map still caches the element it saw first, which is no longer in the document.
        const detached = {
            defaultPopupTemplateEnabled: true,
            isConnected: false,
            getAttribute: (): string | null => null
        };
        mapElements['map-container-view-id'].popupElement = detached;

        assert.equal(declaredPopupElementFor('view-id'), replacement,
            'a detached cached element must not decide what the current declaration is');

        // The widget moved to a corner: still connected, no longer the popup the view opens.
        const cornered = {
            defaultPopupTemplateEnabled: true,
            isConnected: true,
            parentElement: mapElements['map-container-view-id'],
            getAttribute: (): string | null => 'top-right'
        };
        mapElements['map-container-view-id'].popupElement = cornered;

        assert.equal(declaredPopupElementFor('view-id'), replacement,
            'a cached element that left the popup slot must not decide what OpenPopup uses');

        // The widget moved under a different map: still connected, still tagged for the popup slot, not this map's.
        const foreign: any = {
            defaultPopupTemplateEnabled: true,
            isConnected: true,
            parentElement: { id: 'map-container-other-view' },
            getAttribute: (): string | null => 'popup'
        };
        mapElements['map-container-view-id'].popupElement = foreign;

        assert.equal(declaredPopupElementFor('view-id'), replacement,
            'an element belonging to another map must not decide what this view opens');

        // Nothing in the popup slot, but a popup widget placed as a corner overlay: not the view's popup.
        mapElements['map-container-view-id'].querySelector = (): any => null;
        mapElements['map-container-view-id'].popupElement = null;

        assert.equal(declaredPopupElementFor('view-id'), null,
            'a popup outside the popup slot must not decide what OpenPopup uses');
        assert.notEqual(declaredPopupElementFor('view-id'), cornerPopup);
    } finally {
        (globalThis as any).document = previous;
    }
});
