import {arcGisObjectRefs, getView} from "./testRunner.js";

// The <arcgis-editor> element is not populated until its web component finishes loading, and the
// update-features workflow starts asynchronously after StartUpdateFeaturesWorkflow returns.
async function waitFor(description, probe, timeoutMs = 15000) {
    const deadline = Date.now() + timeoutMs;
    let value = probe();
    while (!value && Date.now() < deadline) {
        await new Promise(resolve => setTimeout(resolve, 100));
        value = probe();
    }
    if (!value) {
        throw new Error(`Timed out after ${timeoutMs}ms waiting for ${description}`);
    }
    return value;
}

// Resolves once the view has created a layer view for the layer. Waiting in JavaScript keeps the test independent of
// whether the layerview-create event also reaches C#.
export async function waitForLayerView(methodName, layerId) {
    const view = getView(methodName);
    let layer;
    try {
        layer = await waitFor(`layer ${layerId} in arcGisObjectRefs`, () => arcGisObjectRefs[layerId]);
    } catch (e) {
        const mapLayers = (view.map?.layers?.toArray() ?? []).map(l =>
            `${l.declaredClass}|id=${l.id}|title=${l.title}|loaded=${l.loaded}|status=${l.loadStatus}`
            + `|err=${l.loadError?.message}|inRefs=${Object.values(arcGisObjectRefs).includes(l)}`);
        throw new Error(`${e.message}. map layers: ${mapLayers.join(' ; ')}`);
    }
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(
            `No layer view for ${layer.title ?? layerId} after 30s; layer.loaded=${layer.loaded}, `
            + `loadStatus=${layer.loadStatus}, loadError=${layer.loadError?.message}`)), 30000);
    });
    try {
        await Promise.race([view.whenLayerView(layer), timeout]);
    } finally {
        clearTimeout(timer);
    }
}

// Starts the multi-feature workflow through the element's own method. EditorWidget.StartUpdateFeaturesWorkflow cannot
// be used yet: both of its overloads reach the element with no argument (see docs/pro-editor-multi-feature-editing.md).
// The object IDs are read back from the layer: a Source graphic's integer OBJECTID attribute reaches the JavaScript
// layer as a string, so IDs written in the test (1, 2, 3) would match no feature.
export async function startMultiFeatureWorkflow(methodName, editorId, layerId) {
    const editor = arcGisObjectRefs[editorId];
    const layer = arcGisObjectRefs[layerId];
    await editor.startUpdateFeaturesWorkflow({layer, objectIds: await layer.queryObjectIds()});
}

// While several features are edited, editor.activeWorkflow is an outer "update" workflow whose nested workflow, of type
// "update-features", owns the batch attribute form.
function findUpdateFeaturesWorkflow(editor) {
    const nested = editor.activeWorkflow?.activeWorkflow;
    return nested?.type === "update-features" ? nested : null;
}

function describeWorkflows(editor) {
    const describe = w => w ? w.type : String(w);
    return `element.state=${editor.state}; element.activeWorkflow=${describe(editor.activeWorkflow)}; `
        + `widget.activeWorkflow=${describe(editor.widget?.activeWorkflow)}; `
        + `viewModel.activeWorkflow=${describe(editor.viewModel?.activeWorkflow)}; `
        + `viewModel.state=${editor.viewModel?.state}; `
        + `nested=${editor.activeWorkflow?.activeWorkflow?.type}; `
        + `nestedFeatures=${editor.activeWorkflow?.activeWorkflow?.formViewModel?.features?.length}`;
}

// Asserts that the editor's active workflow is an update-features workflow over exactly `expectedCount`
// features, which is what distinguishes the multi-feature flow from the single-feature update workflow.
export async function assertMultiFeatureWorkflowActive(methodName, editorId, expectedCount) {
    const editor = arcGisObjectRefs[editorId];
    if (!editor) {
        throw new Error(`Editor ${editorId} not found in arcGisObjectRefs`);
    }

    let workflow;
    try {
        workflow = await waitFor("an active update-features workflow", () => findUpdateFeaturesWorkflow(editor));
    } catch (e) {
        throw new Error(`${e.message}. ${describeWorkflows(editor)}`);
    }
    try {
        await waitFor(`${expectedCount} features in the workflow form`,
            () => workflow.formViewModel?.features?.length === expectedCount);
    } catch (e) {
        let dataState;
        try {
            await workflow.data.when();
            dataState = `data loaded with ${workflow.data.fullFeatures?.length} full features`;
        } catch (dataError) {
            dataState = `data.when() failed: ${dataError.message}`;
        }
        throw new Error(`${e.message}. ${describeWorkflows(editor)}; ${dataState}`);
    }
}

// Sets one field to the same value on every feature in the active workflow's batch form, commits the workflow on the
// editor, and asserts every feature of the layer carries the new value. A mismatch throws.
export async function setFieldOnAllFeaturesAndCommit(methodName, editorId, layerId, fieldName, value, expectedCount) {
    const editor = arcGisObjectRefs[editorId];
    const layer = arcGisObjectRefs[layerId];
    const workflow = await waitFor("an active update-features workflow", () => findUpdateFeaturesWorkflow(editor));
    const form = workflow.formViewModel;
    const features = form.features.toArray();
    if (features.length !== expectedCount) {
        throw new Error(`Expected the batch form to hold ${expectedCount} features, found ${features.length}`);
    }

    // Guards against a vacuous pass: the layer must not already hold the value.
    const before = await layer.queryFeatures({where: "1=1", outFields: ["*"], returnGeometry: false});
    if (before.features.some(f => f.attributes[fieldName] === value)) {
        throw new Error(`Expected no feature to have ${fieldName}=${value} before the edit`);
    }

    await form.setValueForFieldName(fieldName, value, features);
    await editor.activeWorkflow.commit();

    const result = await layer.queryFeatures({where: "1=1", outFields: ["*"], returnGeometry: false});
    const mismatches = result.features.filter(f => f.attributes[fieldName] !== value);
    if (result.features.length !== features.length) {
        throw new Error(`Expected ${features.length} features on the layer, found ${result.features.length}`);
    }
    if (mismatches.length > 0) {
        throw new Error(`${mismatches.length} of ${result.features.length} features do not have ${fieldName}=${value}: `
            + JSON.stringify(mismatches.map(f => f.attributes)));
    }
}
