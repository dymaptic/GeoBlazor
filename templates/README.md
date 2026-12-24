# GeoBlazor Templates

This is the developer documentation file. For the packaged readme, see [PackageREADME.md](PackageREADME.md).

This package contains copies of the ASP.NET Core Blazor and MAUI Blazor hybrid Microsoft templates,
modified to include GeoBlazor components and dependencies.

To build the templates, run the C# build script from the repository root. To test with an
existing version of GeoBlazor, you will want to define the versions as command line arguments, like this:

```bash
dotnet ./build-tools/win-x64/BuildTemplates.dll -c 5.0.0 -i
```

Options:

- `-c, --core-version` - Override the library version
- `-i, --install` - Install templates after building
- `-t, --templates-dir` - Override templates directory path
- `-h, --help` - Display help

This will also install the templates for you locally, so you can immediately test them from the command
line, Visual Studio, or VS Code (with the C# Dev Kit). To test from Rider, you must use the `New Solution` dialog,
select `Manage Templates`, and select the `.nupkg` file in the `bin/Release` folder.

The build script keeps the templates up to date with the latest versions of Microsoft NuGet packages. It reads
`GeoBlazorVersion` from the repository-root `Directory.Build.props` to set the version of GeoBlazor.

The package ID the templates reference is the `LibraryPackageId` constant at the top of
`build-tools/build-scripts/BuildTemplates.cs`. The script stamps it into every template's `PackageReference` and
into any `_content/<id>` markup link it finds, so a package rename is a one-line change there. The `@using` and
`using` namespaces are separate and are edited by hand.

There is one template set and no per-edition variant, so there is one `dotnet new install` and one run of this script.
The templates call `AddGeoBlazor` and need no registration key. The `RegistrationKey` placeholder in `appsettings` is optional.

It also copies the files in the `Pages` folder into all four templates, so you can update the page samples for all
templates by updating the files in that folder and running the script.

## Target frameworks and vendored Bootstrap

The two web templates (`geoblazor` and `geoblazor-wasm`) offer `net10.0` and `net11.0`, and default to `net11.0`,
which is what the stock ASP.NET Core 11 templates generate. The two MAUI (multi-platform application UI) templates
stay on `net10.0`, because there is no .NET 11 MAUI workload yet and the installed stock MAUI templates offer only
that framework. `BuildTemplates.cs` holds the framework list and the templates that must stay on `net10.0`.

All four templates vendor Bootstrap 5.3.8, the version the .NET 11 `blazor` and `blazorwasm` templates ship.
`THIRD-PARTY-NOTICES.md` records the version and the file count per template; update it whenever the vendored copy
is refreshed.

There unfortunately is not a lot of documentation on the custom templating process, but here are the links used to create
these templates:

- [Custom Templates for dotnet new](https://learn.microsoft.com/en-us/dotnet/core/tools/custom-templates)
- [Dotnet Templating Wiki](https://github.com/dotnet/templating/wiki)
- [Blazor Web App Template Source Code](https://github.com/dotnet/aspnetcore/tree/main/src/ProjectTemplates/Web.ProjectTemplates/content/BlazorWeb-CSharp)
- [Blazor WebAssembly Standalone Template Source Code](https://github.com/dotnet/aspnetcore/tree/main/src/ProjectTemplates/Web.ProjectTemplates/content/ComponentsWebAssembly-CSharp)
- [MAUI Blazor Template Source Code](https://github.com/dotnet/maui/tree/main/src/Templates/src/templates/maui-blazor)
- [MAUI Blazor and Web Template Source Code](https://github.com/dotnet/maui/tree/main/src/Templates/src/templates/maui-blazor-solution)