import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {it} from 'node:test';
import esbuild from 'esbuild';
import {calciteComponentImport, createCalciteImportStrip, readLoaderTags} from '../../calciteImports.js';

// The lazy registration works by replacing ArcGIS's own side-effect Calcite imports with the Calcite loader's tag
// table, so the two things that can silently break it are the rewrite (a form it stops matching) and the table (a
// component ArcGIS imports that the loader cannot stand in for). Both are exercised here against the installed
// packages rather than against the text of the build script.
const projectDirectory: string = fileURLToPath(new URL('../../', import.meta.url)).replace(/[\\/]$/, '');
const nodeModules: string = join(projectDirectory, 'node_modules');
const loaderTags: Set<string> = readLoaderTags();

function arcGisModuleSources(...packages: string[]): string[] {
    const sources: string[] = [];

    const walk = (directory: string): void => {
        for (const entry of readdirSync(directory, {withFileTypes: true})) {
            const path: string = join(directory, entry.name);

            if (entry.isDirectory()) {
                walk(path);
            } else if (entry.name.endsWith('.js')) {
                sources.push(readFileSync(path, 'utf8'));
            }
        }
    };

    for (const name of packages) {
        walk(join(nodeModules, name, 'dist'));
    }

    return sources;
}

it('has a lazy stub to stand in for every Calcite component the ArcGIS packages import', () => {
    const importedTags = new Set<string>();
    const strayImports: string[] = [];

    for (const source of arcGisModuleSources('@arcgis/map-components', '@arcgis/common-components')) {
        for (const match of source.matchAll(/import\s*(["'])@esri\/calcite-components\/([^"']+)\1/g)) {
            const tag: string | undefined = /^components\/(calcite-[a-z0-9-]+)$/.exec(match[2])?.[1];

            if (tag === undefined) {
                strayImports.push(match[2]);
            } else {
                importedTags.add(tag);
            }
        }
    }

    assert.deepEqual(strayImports, [], 'every ArcGIS side-effect Calcite import names a component directory');
    assert.ok(importedTags.size > 0, 'the packages import Calcite components');

    // A component the loader does not register would stay undefined once the import is stripped.
    const unregistered: string[] = [...importedTags].filter((tag) => !loaderTags.has(tag)).sort();
    assert.deepEqual(unregistered, [], 'the loader registers every tag ArcGIS imports');
});

it('strips side-effect component imports in the shapes the packages use and leaves the rest alone', () => {
    const strip = createCalciteImportStrip(new Set(['calcite-icon', 'calcite-panel']));
    const source: string = [
        'import "@esri/calcite-components/components/calcite-icon";',
        "import '@esri/calcite-components/components/calcite-panel';",
        'import"@esri/calcite-components/components/calcite-icon";',
        "import { Button as CalciteButton } from '@esri/calcite-components-react';",
        'const a = 1;',
        'import "@esri/calcite-components/components/calcite-panel";'
    ].join('\r\n');
    const rewritten: string = strip(source, 'fixture.js');

    assert.ok(!/@esri\/calcite-components\/components\/calcite-(icon|panel)/.test(rewritten),
        'no side-effect component import survives');
    // A different package with a shared prefix names its own components and must reach the bundle untouched.
    assert.ok(rewritten.includes("import { Button as CalciteButton } from '@esri/calcite-components-react';"));
    assert.ok(rewritten.includes('const a = 1;'));
});

it('fails the build instead of quietly leaving a component eager', () => {
    // A tag the loader cannot stand in for.
    assert.throws(() => createCalciteImportStrip(new Set(['calcite-icon']))(
        'import "@esri/calcite-components/components/calcite-panel";\n', 'fixture.js'),
    /registers no calcite-panel/);

    // An import form the pattern does not match: the strip would match nothing, so the build has to stop.
    assert.throws(() => createCalciteImportStrip(new Set(['calcite-icon']))(
        'import /* the panel */ "@esri/calcite-components/components/calcite-icon";\n', 'fixture.js'),
    /still names @esri\/calcite-components\/components\/calcite-icon/);

    // A binding the widget code genuinely uses. Removing it would break the widget, so a human decides.
    assert.throws(() => createCalciteImportStrip(new Set(['calcite-button']))(
        "import { Button } from '@esri/calcite-components/components/calcite-button';\n", 'fixture.js'),
    /still names @esri\/calcite-components\/components\/calcite-button/);
});

it('drops Calcite from the graph of a real ArcGIS widget module', async () => {
    const strip = createCalciteImportStrip();

    // @arcgis-zoom imports calcite-button, which imports calcite-icon and calcite-loader, so it is the smallest real
    // module that shows both the strip and its transitive effect.
    const result = await esbuild.build({
        entryPoints: [join(nodeModules, '@arcgis/map-components/dist/components/arcgis-zoom/index.js')],
        bundle: true,
        write: false,
        format: 'esm',
        metafile: true,
        logLevel: 'silent',
        loader: {'.css': 'empty', '.woff2': 'empty', '.svg': 'empty'},
        plugins: [{
            name: 'stripCalciteImports',
            setup(build): void {
                build.onLoad({filter: /@arcgis[\\/](map-components|common-components)[\\/].*\.js$/}, (file) => ({
                    contents: strip(readFileSync(file.path, 'utf8'), file.path),
                    loader: 'js'
                }));
            }
        }]
    });
    const inputs: string[] = Object.values(result.metafile!.outputs)
        .flatMap((output) => Object.keys(output.inputs));

    assert.ok(inputs.some((input) => input.includes('arcgis-zoom/customElement.js')),
        'the widget itself is still bundled');
    assert.deepEqual(inputs.filter((input) => /calcite-components\/dist\/components\/calcite-/.test(input)), [],
        'no Calcite component module reaches the plugin-built graph');
});

it('matches only component directories, so any other package subpath is reported rather than removed', () => {
    const source: string = 'import "@esri/calcite-components/loader";\n';

    assert.equal(source.replace(calciteComponentImport, ''), source);
    assert.throws(() => createCalciteImportStrip(new Set(['calcite-icon']))(source, 'fixture.js'),
        /still names @esri\/calcite-components\/loader/);
});
