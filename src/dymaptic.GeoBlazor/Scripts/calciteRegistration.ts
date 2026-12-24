import { defineCustomElements } from '@esri/calcite-components/loader';

// The bundle used to register only the Calcite tags that ArcGIS's own widget modules import for their chrome: label,
// icon, panel, button, list, list-item, action, checkbox and input. Any other Calcite tag a consumer wrote stayed an
// undefined custom element, which renders nothing and logs nothing, so a radio group, a select or a slider silently
// produced an empty box. The package's index entry cannot fix that: it exports the asset-path helpers and nothing
// that defines a tag.
//
// The loader entry is the package's lazy registration table: one stub per tag, and a component's own module is
// imported when the first element of that tag is constructed. `esBuild.js` drops ArcGIS's side-effect Calcite imports
// for the same reason, so this is the only registration path and every component arrives on first use, ArcGIS's
// included.
//
// The stub is not the component class. `customElements.get('calcite-x')` returns the stub, `whenDefined` resolves
// before the implementation exists, and a synchronous method called that early throws; an app that needs the
// implementation awaits `componentOnReady()`. Attributes and properties set before that point are captured and
// replayed, and markup already on the page upgrades in place, so a Blazor render that happens first is not lost.

// Runs once per page, when the core module graph evaluates. The loader skips a tag that is already defined.
defineCustomElements();
