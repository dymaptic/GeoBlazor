import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import process from 'process';
import {createCalciteImportStrip} from './calciteImports.js';

const args = process.argv.slice(2);
const isRelease = args.includes('--release');
const OUTPUT_DIR = path.resolve('./wwwroot/js');

// Release maps live outside wwwroot so they never enter the NuGet package or the static web asset
// manifest, and each Release output points at the versioned URL where the release workflow's zip is
// hosted. Debug maps stay beside the JavaScript so local builds debug without a network fetch.
const DEFAULT_SOURCE_MAP_OUTPUT_DIR = './bin/Release/sourcemaps';

function readGeoBlazorVersion() {
    const props = fs.readFileSync(path.resolve('../../Directory.Build.props'), 'utf8');
    const match = props.match(/<GeoBlazorVersion>([^<]+)<\/GeoBlazorVersion>/);
    if (!match) {
        throw new Error('Could not read GeoBlazorVersion from Directory.Build.props for the source map URL.');
    }
    return match[1].trim();
}

function getSourceMapBaseUrl() {
    const configured = process.env.GEOBLAZOR_SOURCE_MAP_BASE_URL?.trim();
    const baseUrl = configured || `https://geoblazor.com/sourcemaps/${readGeoBlazorVersion()}/`;
    return baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
}

const sourceMapBaseUrl = isRelease ? getSourceMapBaseUrl() : null;
const mapOutputDir = isRelease
    ? path.resolve(process.env.GEOBLAZOR_SOURCE_MAP_OUTPUT_DIR || DEFAULT_SOURCE_MAP_OUTPUT_DIR)
    : null;

// @arcgis/map-components inlines a stylesheet rule for the feature-content loading spinner that asks for
// `./assets/attachments/images/loading-throb.gif`. Because that stylesheet is adopted from this bundle instead of
// from the package, the URL resolves against the application's own origin, where nothing serves /assets; and the
// file it names does not exist even where the package's assets are published, since both the package and the CDN
// ship `loading-throb.avif`. Every popup therefore requested a 404 image. Measured against the pinned
// @arcgis/map-components 5.1.17.
//
// Inlining the shipped file as a data URI fixes that at the source and leaves the rule working, including for an
// application that hosts the SDK itself with no network access. Drop this rewrite when the SDK ships a stylesheet
// that names an asset it actually publishes.
const staleLoadingThrobUrl = 'url(./assets/attachments/images/loading-throb.gif)';
const loadingThrobFile = path.resolve('./node_modules/@arcgis/map-components/dist/cdn/assets/attachments/images/loading-throb.avif');

const loadingThrobUrl = (() => {
    if (!fs.existsSync(loadingThrobFile)) {
        throw new Error(`${loadingThrobFile} is missing, so the popup loading spinner cannot be inlined. ` +
            'If @arcgis/map-components renamed the file, update the rewrite in esBuild.js.');
    }

    return `url(data:image/avif;base64,${fs.readFileSync(loadingThrobFile).toString('base64')})`;
})();

// ArcGIS's own side-effect Calcite imports go through calciteImports.js, which explains the rewrite and both of its
// guards.
const stripCalciteImports = createCalciteImportStrip();

const mapComponentsAssetRewrites = {
    name: 'mapComponentsAssetRewrites',
    setup(build) {
        build.onLoad({filter: /@arcgis[\\/](map-components|common-components)[\\/].*\.js$/}, async (file) => {
            const contents = await fs.promises.readFile(file.path, 'utf8');
            const rewritten = stripCalciteImports(
                contents.replaceAll(staleLoadingThrobUrl, loadingThrobUrl), file.path);

            // Undefined hands the file back to esbuild's own loader, so only the modules that carry the stale rule
            // or a side-effect Calcite import are rewritten here.
            return rewritten === contents ? undefined : {contents: rewritten, loader: 'js'};
        });
    }
};

// One bundle for one library. The Pro config that used to sit beside this one listed its own logic
// components and operators here, and a copy step rewrote Core's engine modules with a `pro_` prefix so the
// two bundles could not collide. Both are gone: every module below lives in Scripts/ and each one needs its
// own unhashed output file, because C# imports it by name through
// JsModuleManager.GetLogicComponent(ComponentName).
let options = {
    entryPoints: [
        // main entry point
        './Scripts/geoBlazor.ts',
        // logic components
        './Scripts/geometryEngine.ts',
        './Scripts/locationService.ts',
        './Scripts/projectionEngine.ts',
        './Scripts/popupTemplateGenerator.ts',
        './Scripts/pieChartGenerator.ts',
        './Scripts/routeService.ts',
        './Scripts/arcGisRest.ts',
        './Scripts/labelGenerator.ts',
        './Scripts/queryService.ts',
        './Scripts/wfsUtils.ts',
        './Scripts/networkService.ts',
        './Scripts/serviceAreaService.ts',
        './Scripts/affineTransformOperator.ts',
        './Scripts/alphaShapeOperator.ts',
        './Scripts/areaOperator.ts',
        './Scripts/autoCompleteOperator.ts',
        './Scripts/boundaryOperator.ts',
        './Scripts/bufferOperator.ts',
        './Scripts/centroidOperator.ts',
        './Scripts/clipOperator.ts',
        './Scripts/containsOperator.ts',
        './Scripts/convexHullOperator.ts',
        './Scripts/crossesOperator.ts',
        './Scripts/cutOperator.ts',
        './Scripts/densifyOperator.ts',
        './Scripts/differenceOperator.ts',
        './Scripts/disjointOperator.ts',
        './Scripts/distanceOperator.ts',
        './Scripts/equalsOperator.ts',
        './Scripts/extendOperator.ts',
        './Scripts/generalizeOperator.ts',
        './Scripts/geodesicBufferOperator.ts',
        './Scripts/geodesicProximityOperator.ts',
        './Scripts/geodeticAreaOperator.ts',
        './Scripts/geodeticDensifyOperator.ts',
        './Scripts/geodeticDistanceOperator.ts',
        './Scripts/geodeticLengthOperator.ts',
        './Scripts/geodeticUtilsOperator.ts',
        './Scripts/graphicBufferOperator.ts',
        './Scripts/integrateOperator.ts',
        './Scripts/intersectionOperator.ts',
        './Scripts/intersectsOperator.ts',
        './Scripts/isNearOperator.ts',
        './Scripts/labelPointOperator.ts',
        './Scripts/lengthOperator.ts',
        './Scripts/linesToPolygonsOperator.ts',
        './Scripts/locateBetweenOperator.ts',
        './Scripts/minimumBoundingCircleOperator.ts',
        './Scripts/multiPartToSinglePartOperator.ts',
        './Scripts/offsetOperator.ts',
        './Scripts/overlapsOperator.ts',
        './Scripts/polygonOverlayOperator.ts',
        './Scripts/polygonSlicerOperator.ts',
        './Scripts/projectOperator.ts',
        './Scripts/proximityOperator.ts',
        './Scripts/relateOperator.ts',
        './Scripts/reshapeOperator.ts',
        './Scripts/shapePreservingProjectOperator.ts',
        './Scripts/simplifyOGCOperator.ts',
        './Scripts/simplifyOperator.ts',
        './Scripts/symmetricDifferenceOperator.ts',
        './Scripts/touchesOperator.ts',
        './Scripts/unionOperator.ts',
        './Scripts/withinOperator.ts',
    ],
    chunkNames: 'gb_[name]_[hash]',
    bundle: true,
    sourcemap: isRelease ? 'external' : true,
    format: 'esm',
    outdir: OUTPUT_DIR,
    splitting: true,
    loader: {
        // ArcGIS loads its own themes from the CDN, and geoBlazor.ts loads css/geoblazor.css explicitly.
        // Do not emit an unused stylesheet for every JavaScript entry point and split chunk.
        ".css": "empty",
        ".woff2": "file"
    },
    metafile: true,
    minify: isRelease,
    plugins: [mapComponentsAssetRewrites]
}

// check if output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
    console.log('Output directory does not exist. Creating it.');
    fs.mkdirSync(OUTPUT_DIR, {recursive: true});
}

// Remove unused CSS left by an older build, and remove Debug maps before a Release build so the hosted folder
// and zip hold exactly this Release output.
for (const file of fs.readdirSync(OUTPUT_DIR)) {
    if (file.endsWith('.css') || file.endsWith('.css.map') || (isRelease && file.endsWith('.map'))) {
        fs.rmSync(path.join(OUTPUT_DIR, file), {force: true});
    }
}

if (isRelease) {
    fs.rmSync(mapOutputDir, {recursive: true, force: true});
}

try {
    await esbuild.build(options);
} catch (err) {
    console.error(`ESBuild Failed: ${err}`);
    process.exit(1);
}

if (isRelease) {
    // esbuild writes each map beside its output and, in external mode, adds no sourceMappingURL comment.
    // Move the maps under mapOutputDir/js, matching the path appended to sourceMapBaseUrl, and point each
    // JavaScript file at its hosted URL.
    const hostedMapDir = path.join(mapOutputDir, 'js');
    fs.mkdirSync(hostedMapDir, {recursive: true});

    for (const file of fs.readdirSync(OUTPUT_DIR)) {
        const outputPath = path.join(OUTPUT_DIR, file);
        if (file.endsWith('.map')) {
            fs.renameSync(outputPath, path.join(hostedMapDir, file));
        }
    }

    for (const file of fs.readdirSync(OUTPUT_DIR)) {
        if (!file.endsWith('.js')) {
            continue;
        }

        const outputPath = path.join(OUTPUT_DIR, file);
        const mapUrl = `${sourceMapBaseUrl}js/${encodeURIComponent(file)}.map`;
        const contents = fs.readFileSync(outputPath, 'utf8');
        fs.writeFileSync(outputPath, `${contents.trimEnd()}\n//# sourceMappingURL=${mapUrl}\n`);
    }
}
