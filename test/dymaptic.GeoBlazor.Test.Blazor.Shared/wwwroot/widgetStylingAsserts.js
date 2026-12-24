import {queryComposed} from "./testRunner.js";

const expectedWidgetBackground = "rgb(7, 8, 9)";
const expectedHeadingColor = "rgb(10, 20, 30)";

function isEsriWidget(element) {
    return element.classList.contains("esri-widget");
}

function isEsriWidgetHeading(element) {
    return element.classList.contains("esri-widget__heading");
}

function findDeep(root, predicate, depth = 0) {
    if (!root || depth > 6) {
        return null;
    }

    for (const element of root.querySelectorAll?.("*") ?? []) {
        if (predicate(element)) {
            return element;
        }
    }

    for (const element of root.querySelectorAll?.("*") ?? []) {
        if (element.shadowRoot) {
            const found = findDeep(element.shadowRoot, predicate, depth + 1);
            if (found) {
                return found;
            }
        }
    }

    return null;
}

async function waitFor(description, find, timeoutMs = 10000) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        const value = find();
        if (value) {
            return value;
        }
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    const label = typeof description === "function" ? description() : description;
    throw new Error(`Timed out waiting for ${label}`);
}

function findWidget(methodName, tagName) {
    const testDiv = document.getElementById(methodName);
    return testDiv ? queryComposed(tagName, testDiv) : null;
}

/**
 * A rule in the app stylesheet targeting .esri-widget / .esri-widget__heading matches a light-DOM element,
 * but does not reach the elements inside the widgets' shadow roots.
 */
export async function assertLegacyEsriClassRulesDoNotReachShadowDom(methodName) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`The test container #${methodName} is missing, so the app stylesheet scope cannot be checked.`);
    }
    const probe = document.createElement("div");
    probe.className = "esri-widget esri-widget__heading";
    probe.textContent = "app stylesheet probe";
    // Place the light-DOM probe inside the same #WidgetStylingTests scope as the rendered widgets.
    testDiv.appendChild(probe);

    try {
        const probeStyle = getComputedStyle(probe);
        if (probeStyle.backgroundColor !== expectedWidgetBackground) {
            throw new Error(`The app .esri-widget rule did not match a light-DOM probe: computed background-color was`
                + ` ${probeStyle.backgroundColor}, expected ${expectedWidgetBackground}. Check site.css.`);
        }
        if (probeStyle.color !== expectedHeadingColor) {
            throw new Error(`The app .esri-widget__heading rule did not match a light-DOM probe: computed color was`
                + ` ${probeStyle.color}, expected ${expectedHeadingColor}. Check site.css.`);
        }

        const legend = await waitFor("<arcgis-legend>", () => findWidget(methodName, "arcgis-legend"));
        const search = await waitFor("<arcgis-search>", () => findWidget(methodName, "arcgis-search"));

        const legendRoot = await waitFor("<arcgis-legend> .esri-widget root",
            () => findDeep(legend.shadowRoot, isEsriWidget));
        const legendHeading = await waitFor("<arcgis-legend> .esri-widget__heading",
            () => findDeep(legend.shadowRoot, isEsriWidgetHeading));
        const searchRoot = await waitFor("<arcgis-search> .esri-widget root",
            () => findDeep(search.shadowRoot, isEsriWidget));

        const legendRootBackground = getComputedStyle(legendRoot).backgroundColor;
        if (legendRootBackground === expectedWidgetBackground) {
            throw new Error("The app .esri-widget rule reached the legend's shadow-root .esri-widget element;"
                + ` its background-color was ${legendRootBackground}`);
        }

        const legendHeadingColor = getComputedStyle(legendHeading).color;
        if (legendHeadingColor === expectedHeadingColor) {
            throw new Error("The app .esri-widget__heading rule reached the legend's shadow-root heading;"
                + ` its color was ${legendHeadingColor}`);
        }

        const searchRootBackground = getComputedStyle(searchRoot).backgroundColor;
        if (searchRootBackground === expectedWidgetBackground) {
            throw new Error("The app .esri-widget rule reached the search widget's shadow-root .esri-widget element;"
                + ` its background-color was ${searchRootBackground}`);
        }
    } finally {
        probe.remove();
    }
}

/**
 * Returns the part names a shadow root exposes to its host: parts on elements in the root's own tree,
 * plus parts from nested shadow roots that each intervening shadow host forwards with `exportparts`.
 * A `part` attribute nested behind a host without forwarding is private to that host.
 */
function exposedPartNames(root) {
    const names = new Set();
    for (const element of root.querySelectorAll("*")) {
        const part = (element.getAttribute("part") ?? "").trim();
        for (const name of part.split(/\s+/).filter(Boolean)) {
            names.add(name);
        }
    }
    for (const element of root.querySelectorAll("*")) {
        const exportparts = (element.getAttribute("exportparts") ?? "").trim();
        if (!element.shadowRoot || !exportparts) {
            continue;
        }
        const nestedNames = exposedPartNames(element.shadowRoot);
        for (const entry of exportparts.split(",")) {
            const [inner, outer] = entry.split(":").map(value => value.trim());
            if (inner && nestedNames.has(inner)) {
                names.add(outer || inner);
            }
        }
    }
    return names;
}

function findExposedPartHooks(host, label) {
    if (!host.shadowRoot) {
        return [];
    }
    const names = [...exposedPartNames(host.shadowRoot)];
    return names.length === 0 ? [] : [`${label} shadow parts: ${names.join(", ")}`];
}

/**
 * CSS custom properties inherit into the widgets' shadow trees: the Calcite tokens restyle the shadow-root
 * markup, and the widget's own --arcgis-internal-* variables reach its private layout rules.
 * Neither widget exposes any shadow part names (direct `part` attributes or `exportparts` forwarding),
 * so ::part() has no selector for them.
 */
export async function assertCustomPropertiesReachShadowDomAndPartsAreNotExposed(methodName) {
    const legend = await waitFor("<arcgis-legend>", () => findWidget(methodName, "arcgis-legend"));
    const search = await waitFor("<arcgis-search>", () => findWidget(methodName, "arcgis-search"));

    const legendRoot = await waitFor("<arcgis-legend> .esri-widget root",
        () => findDeep(legend.shadowRoot, isEsriWidget));
    const legendHeading = await waitFor("<arcgis-legend> .esri-widget__heading",
        () => findDeep(legend.shadowRoot, isEsriWidgetHeading));
    const searchRoot = await waitFor("<arcgis-search> .esri-widget root",
        () => findDeep(search.shadowRoot, isEsriWidget));

    const originalHeadingColor = getComputedStyle(legendHeading).color;
    const originalHeadingMarginTop = getComputedStyle(legendHeading).marginTop;
    const originalLegendRootBackground = getComputedStyle(legendRoot).backgroundColor;
    const originalSearchRootBackground = getComputedStyle(searchRoot).backgroundColor;

    const tokenColor = "rgb(12, 34, 56)";
    const internalMargin = "13px 0px 17px 0px";
    const searchTokenBackground = "rgb(21, 43, 65)";

    let applied = false;
    try {
        legend.style.setProperty("--calcite-color-text-2", tokenColor);
        await waitFor(() => `legend heading to take --calcite-color-text-2 (last was`
            + ` ${getComputedStyle(legendHeading).color})`,
            () => getComputedStyle(legendHeading).color === tokenColor ? tokenColor : null);

        legend.style.setProperty("--arcgis-internal-legend-heading-margin", internalMargin);
        await waitFor(() => `legend heading to take --arcgis-internal-legend-heading-margin (last was`
            + ` ${getComputedStyle(legendHeading).marginTop})`,
            () => getComputedStyle(legendHeading).marginTop === "13px" ? "13px" : null);

        const legendRootBackground = getComputedStyle(legendRoot).backgroundColor;
        if (legendRootBackground !== originalLegendRootBackground) {
            throw new Error(`Setting --calcite-color-text-2 on <arcgis-legend> changed its .esri-widget background`
                + ` from ${originalLegendRootBackground} to ${legendRootBackground}; this probe expected it unchanged`);
        }

        search.style.setProperty("--calcite-color-foreground-1", searchTokenBackground);
        await waitFor(() => `search root background to take --calcite-color-foreground-1 (last was`
            + ` ${getComputedStyle(searchRoot).backgroundColor})`,
            () => getComputedStyle(searchRoot).backgroundColor === searchTokenBackground
                ? searchTokenBackground : null);

        const parts = [
            ...findExposedPartHooks(legend, "legend"),
            ...findExposedPartHooks(search, "search")
        ];
        if (parts.length > 0) {
            throw new Error(`The widgets expose ::part() or exportparts hooks: ${parts.join(", ")};`
                + " ::part() can target them");
        }
        applied = true;
    } finally {
        legend.style.removeProperty("--calcite-color-text-2");
        legend.style.removeProperty("--arcgis-internal-legend-heading-margin");
        search.style.removeProperty("--calcite-color-foreground-1");
        if (applied) {
            await waitFor(`legend heading color to return to ${originalHeadingColor}`,
                () => getComputedStyle(legendHeading).color === originalHeadingColor ? true : null);
            await waitFor(`legend heading margin-top to return to ${originalHeadingMarginTop}`,
                () => getComputedStyle(legendHeading).marginTop === originalHeadingMarginTop ? true : null);
            await waitFor(`search root background to return to ${originalSearchRootBackground}`,
                () => getComputedStyle(searchRoot).backgroundColor === originalSearchRootBackground ? true : null);
        }
    }
}
