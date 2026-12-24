# GeoBlazor package smoke test

Consumes `dymaptic.GeoBlazor` as a packed `.nupkg` (a `PackageReference`, never a `ProjectReference`) and checks
what a NuGet consumer receives:

- every GeoBlazor namespace except `Enums` and `Model` is globally imported into consumer C# code without `using`
  directives, and consumer types with the colliding names `Style`, `RenderMode`, and `FieldInfo` still compile;
- the migration guide's single-namespace removal drops an import, its top-level form does not, and the
  `GeoBlazorImplicitUsings` switch turns every GeoBlazor import off;
- the same guide's claim that Razor component tags do not use C# global imports: a `@code` block resolves a GeoBlazor
  type with no namespace, a GeoBlazor tag with no `_Imports.razor` entry reports RZ10012, and the guide's `@using` in
  `_Imports.razor` resolves it;
- the assembly loads and is the packaged one;
- `AddGeoBlazor` registers and resolves a logic component and an operator;
- the merged `_content/dymaptic.GeoBlazor/js/` assets and their static web asset manifest entries are present;
- unused per-entry and per-chunk stylesheets do not ship, while `css/geoblazor.css` remains available;
- the Release package ships no `.map` files and each JavaScript file points its `sourceMappingURL` at the hosted
  `/sourcemaps/<version>/` URL whose version segment equals the package version;
- the consumer analyzers ship once and load, and the developer-only analyzers do not ship;
- the nuspec has no phantom dependencies (no Pro, licensing, analyzer, or source-generator package) and the bundled
  build-time projects stay private;
- no Pro artwork or other Pro-branded file is packed;
- registration works with no key configured.

This is the only project that uses the `geoblazor_local` feed, and it is not in `dymaptic.GeoBlazor.slnx`. A fresh
clone has no packed package, so a solution build that included it would fail to restore. Packing takes minutes (full
build plus ESBuild), so it stays an explicit step instead of running on every build.

## Run

From the repository root:

```powershell
dotnet restore src/dymaptic.GeoBlazor/dymaptic.GeoBlazor.csproj
dotnet pack src/dymaptic.GeoBlazor/dymaptic.GeoBlazor.csproj --no-restore -c Release -o artifacts/packages
Remove-Item -Recurse -Force test/dymaptic.GeoBlazor.Test.Package/obj/packages -ErrorAction SilentlyContinue
dotnet test test/dymaptic.GeoBlazor.Test.Package
```

The separate restore matters on a clean clone: the Core restore is what runs ESBuild and generates `wwwroot/js`. A
single `dotnet pack` there globs `wwwroot` before the JavaScript exists and packs none (a 12 MB package instead of 87 MB),
which the static-asset tests catch.

The feed is `artifacts/packages` (git-ignored), which is where CI puts the package. `GeoBlazorBuild -pkg` drops the
`.nupkg` in the repository root instead; move it into `artifacts/packages`. Delete `obj/packages` after re-packing,
because the package keeps the same version and an existing extraction is reused.

CI runs this project from `.github/workflows/package-build.yml` on every build, passing the packed version as
`-p:GeoBlazorVersion=<version>`, and the release workflow publishes only after it passes.

## Not covered yet

A map rendering needs a browser. It is a marked TODO in `PackageSmokeTests.cs`, to be added as an opt-in test.