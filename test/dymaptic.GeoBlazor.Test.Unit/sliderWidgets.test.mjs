import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const widgets = [
    [
        "BinaryColorSize",
        "arcgis-slider-binary-color-size-legacy"
    ],
    [
        "ClassedColor",
        "arcgis-slider-classed-color-legacy"
    ],
    [
        "ClassedSize",
        "arcgis-slider-classed-size-legacy"
    ],
    [
        "ColorSize",
        "arcgis-slider-color-size-legacy"
    ],
    [
        "Color",
        "arcgis-slider-color-legacy"
    ],
    [
        "Heatmap",
        "arcgis-slider-heatmap-legacy"
    ],
    [
        "Opacity",
        "arcgis-slider-opacity-legacy"
    ],
    [
        "Size",
        "arcgis-slider-size-legacy"
    ],
    [
        "ScaleRange",
        "arcgis-scale-range-slider"
    ]
];

for (const [name, tag] of widgets) {
    if (name !== 'ScaleRange') {
        test(`${name}SliderWidget builds a web component`, () => {
            const file = `${name[0].toLowerCase()}${name.slice(1)}SliderWidget.ts`;
            const path = new URL(`../../src/dymaptic.GeoBlazor/Scripts/${file}`, import.meta.url);
            const source = readFileSync(path, 'utf8');
            assert.ok(source.includes(`buildJsSlider${name}LegacyWidgetGenerated`),
                'The builder must reuse the matching DOM component implementation');
            assert.ok(!source.includes(`buildJs${name}SliderWidgetGenerated`),
                'The classic SDK widget builder must not run');
        });
    }
    test(`${name}SliderWidget renders its ArcGIS custom element`, () => {
        const path = new URL(`../../src/dymaptic.GeoBlazor/Components/Widgets/${name}SliderWidget.razor`, import.meta.url);
        assert.ok(existsSync(path), `Missing Razor component: ${fileURLToPath(path)}`);
        const source = readFileSync(path, 'utf8');
        assert.ok(source.includes(`<${tag}`), `Expected <${tag}> in the Razor component`);
        assert.ok(source.includes('widget-component-{Id}'), 'The interop builder must find the rendered element');
    });
}

