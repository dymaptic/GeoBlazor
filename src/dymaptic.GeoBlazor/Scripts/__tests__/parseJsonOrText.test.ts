import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { describe, it } from 'node:test';
import { runInNewContext } from 'node:vm';

// geoBlazor.ts imports the whole runtime, so the helper is lifted out of the module by its own closing brace rather
// than loaded through the module graph. A rename breaks this test loudly, which is the point: the generated builders
// call this name from `import { ... } from './geoBlazor'`.
function loadParseJsonOrText(): any {
    const source: string = readFileSync(new URL('../geoBlazor.ts', import.meta.url), 'utf8');
    const start: number = source.indexOf('export function parseJsonOrText(');
    assert.notEqual(start, -1, 'geoBlazor.ts has no parseJsonOrText');

    const close: number = source.indexOf('\n}', start);
    assert.notEqual(close, -1, 'parseJsonOrText does not close at the start of a line');

    const context: any = {};
    runInNewContext(stripTypeScriptTypes(source.slice(start, close + 2).replace('export ', '')), context);

    return context.parseJsonOrText;
}

describe('parseJsonOrText', () => {
    const parseJsonOrText: any = loadParseJsonOrText();

    // A string-to-`any` member usually carries JSON: sourceJSON, extraParameters, elementOverrides, and the rest.
    it('keeps the JSON object and array cases', () => {
        // Compared as JSON because the helper is evaluated in another realm, so its objects carry a different
        // Object.prototype and deepStrictEqual rejects them as unequal.
        assert.equal(JSON.stringify(parseJsonOrText('{"a":1}')), '{"a":1}');
        assert.equal(JSON.stringify(parseJsonOrText('[1,2]')), '[1,2]');
    });

    // A JSON-quoted string is text someone double-encoded on the way in, and is unwrapped once.
    it('unwraps a JSON-quoted string', () => {
        assert.equal(parseJsonOrText('"hello"'), 'hello');
    });

    // The issue: PopupTemplate.content and a popup's open-options content are HTML, which JSON.parse threw on.
    it('passes plain text through unchanged', () => {
        const html: string = '<div class="popup">{NAME}</div>';

        assert.equal(parseJsonOrText(html), html);
        assert.equal(parseJsonOrText(''), '');
        assert.equal(parseJsonOrText('12, Main Street'), '12, Main Street');
        assert.equal(parseJsonOrText('Calle Equinoccio N17-143, Quito'), 'Calle Equinoccio N17-143, Quito');
    });

    // The parse only ever sees a C# string; everything else is handed back as it arrived.
    it('leaves a non-string value alone', () => {
        const value: object = { a: 1 };

        assert.equal(parseJsonOrText(value), value);
        assert.equal(parseJsonOrText(undefined), undefined);
        assert.equal(parseJsonOrText(null), null);
    });

    // Only structured JSON is a value the caller meant to send. A bare number, boolean, or null is text that happens to
    // parse, and ArcGIS reads a raw `any` string slot as text in every case that matters: "1234" is a parcel number
    // and the popup that shows it must not receive the number 1234, and "true" is a label in an attributes bag.
    it('keeps a bare number, boolean, or null as text', () => {
        assert.equal(parseJsonOrText('1234'), '1234');
        assert.equal(parseJsonOrText('-0.21489'), '-0.21489');
        assert.equal(parseJsonOrText('true'), 'true');
        assert.equal(parseJsonOrText('null'), 'null');
    });
});
