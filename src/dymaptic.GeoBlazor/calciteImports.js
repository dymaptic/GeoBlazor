// The ArcGIS widget packages import the Calcite components their chrome draws, side-effect only, by tag: 73 tags
// across 124 modules at the pinned @arcgis/map-components and @arcgis/common-components 5.1.17, and no runtime module
// of theirs reads a binding from one. Those imports were the only reason 68 Calcite component modules sat in the eager
// graph, so the build drops them and each tag arrives through the lazy stubs in `Scripts/calciteRegistration.ts`
// instead, on the first element of that tag.
//
// Leaving them in place costs 45 extra requests on a page that uses no Calcite tag: a Calcite module that a widget
// chunk imports statically and the Calcite loader imports dynamically is extracted into its own chunk, and each
// extracted chunk is fetched at startup. Measured on the Samples `/clustering` page.
//
// This lives outside esBuild.js so the test suite can exercise the rewrite itself rather than the text of the script
// that calls it. Both guards below fail the build on purpose: a Calcite tag the loader does not know, or an import
// form the pattern does not match, would otherwise drop the strip back to nothing and cost that first-load win
// silently.
import fs from 'fs';

const loaderFile = new URL('./node_modules/@esri/calcite-components/dist/loader.js', import.meta.url);

// `@esri/calcite-components/components/calcite-<tag>` only. The package has other subpaths, and a future release could
// add a side-effect module that is not a component, so the pattern names the component directory rather than the
// package.
export const calciteComponentImport =
    /^[ \t]*import\s*(["'])(@esri\/calcite-components\/components\/(calcite-[a-z0-9-]+))\1;?[ \t]*(?:\r?\n|$)/gm;

// Any reference to the package at all. At the pinned packages, zero remain once the side-effect imports are gone, so
// a remainder means either an import form the pattern above did not match or a binding the widget code genuinely uses.
// Both need a human decision, and a build that continues past either one is the silent regression this guard exists
// for.
const remainingCalciteReference = /@esri\/calcite-components\/[^'"\s)]+/g;

/**
 * Reads the tag names the Calcite loader registers, which is the set a side-effect import can be replaced with.
 * @returns {Set<string>}
 */
export function readLoaderTags() {
    const source = fs.readFileSync(loaderFile, 'utf8');
    const tags = new Set();

    for (const match of source.matchAll(/"(calcite-[a-z0-9-]+)":/g)) {
        tags.add(match[1]);
    }

    if (tags.size === 0) {
        throw new Error(`${loaderFile.pathname} declares no calcite-* tag, so the Calcite registration table moved.`);
    }

    return tags;
}

/**
 * Builds the rewrite that drops ArcGIS's side-effect Calcite imports from a module's source.
 * @param {Set<string>} [loaderTags] the tags the Calcite loader registers; read from the package by default
 * @returns {(contents: string, filePath: string) => string}
 */
export function createCalciteImportStrip(loaderTags = readLoaderTags()) {
    return (contents, filePath) => {
        const rewritten = contents.replaceAll(calciteComponentImport, (match, _quote, specifier, tag) => {
            if (!loaderTags.has(tag)) {
                throw new Error(`${filePath} imports "${specifier}", and the Calcite loader registers no ${tag} for a ` +
                    'lazy stub to stand in for it. Recheck the loader table in @esri/calcite-components.');
            }

            return '';
        });

        const leftover = [...new Set([...rewritten.matchAll(remainingCalciteReference)].map((match) => match[0]))];

        if (leftover.length > 0) {
            throw new Error(`${filePath} still names ${leftover.join(', ')} after the Calcite strip. Either an import ` +
                'form moved outside `calciteComponentImport`, or the widget now binds something from the package; ' +
                'teach calciteImports.js the new shape before shipping, or the components quietly become eager again.');
        }

        return rewritten;
    };
}
