# CLAUDE.md - GeoBlazor

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

GeoBlazor is a Blazor component library that brings ArcGIS Maps SDK for JavaScript capabilities to .NET applications. It enables developers to create interactive maps using pure C# code without writing JavaScript.

This repository is the single `dymaptic.GeoBlazor` library. It ships as one NuGet package: there is no separate Core or Pro project, no licensing validator, and no obfuscation step. The types all live under the `dymaptic.GeoBlazor.*` namespaces.

## Related Repositories

| Repository           | URL                                              | Purpose                              |
|----------------------|--------------------------------------------------|--------------------------------------|
| **This Repo**        | https://github.com/dymaptic/GeoBlazor            | The `dymaptic.GeoBlazor` library     |
| GeoBlazor Samples    | https://github.com/dymaptic/GeoBlazor-Samples    | Sample applications                  |

## Architecture

### Library Structure
- **dymaptic.GeoBlazor**: Main library with Blazor components wrapping ArcGIS JavaScript SDK
- **Code Generation**: Uses `.gb.cs` and `.gb.ts` generated files alongside editable `.cs` and `.ts` files
  - DO NOT edit `.gb.*` files - changes will be overwritten
  - Move code from generated files to non-generated versions and mark with `[CodeGenerationIgnore]`
- **TypeScript/JavaScript Bridge**: TypeScript files in `Scripts/` folder compiled via ESBuild
- **Component Pattern**: MapComponents can be used in both Razor markup and C# code

### Key Patterns
- **Dual Constructors**: Components have empty constructor for Razor and parameterized constructor for C# instantiation
- **Wrapper Pattern**: JavaScript objects wrapped in TypeScript classes for method calls
- **Build Functions**: `buildJs*` and `buildDotNet*` functions handle conversions between C#/JS objects

### Project Structure
```
GeoBlazor/
├── src/
│   ├── dymaptic.GeoBlazor/                # Main library source
│   │   ├── Components/                          # Blazor components (MapView, layers, widgets, etc.)
│   │   ├── Scripts/                             # TypeScript interop files
│   │   └── wwwroot/                             # Static assets (JS output, CSS)
│   ├── dymaptic.GeoBlazor.SourceGenerator/ # Source generator for test discovery
│   ├── dymaptic.GeoBlazor.SourceGenerator.Shared/ # Shared source generator code
│   ├── dymaptic.GeoBlazor.Analyzers/       # Roslyn analyzers
│   ├── dymaptic.GeoBlazor.Analyzers.Internal/ # Analyzers for this repository's own code
│   └── dymaptic.GeoBlazor.ESBuild/         # ESBuild MSBuild integration
├── test/
│   ├── dymaptic.GeoBlazor.Test.Unit/       # Unit tests
│   ├── dymaptic.GeoBlazor.SourceGenerator.Tests/ # Source generator tests
│   ├── dymaptic.GeoBlazor.Test.Blazor.Shared/ # Blazor component tests
│   ├── dymaptic.GeoBlazor.Test.WebApp/     # Test runner web application
│   ├── dymaptic.GeoBlazor.Test.Maui/       # MAUI test runner (not in the solution, see its ReadMe.md)
│   └── dymaptic.GeoBlazor.Test.Automation/ # Playwright automation tests
├── templates/                                   # `dotnet new` project templates
├── docs/                                        # Developer documentation
├── build-tools/                                 # Build scripts and platform-specific build binaries
└── Directory.Build.props                        # Version and shared build configuration
```

## Common Commands

### Build
```bash
# Clean build of the library (use linux-x64 or win-x64 as appropriate)
dotnet ./build-tools/linux-x64/GeoBlazorBuild.dll
dotnet ./build-tools/win-x64/GeoBlazorBuild.dll

# GeoBlazorBuild includes many options, use -h to see all options

# Build entire solution (.slnx at repo root)
dotnet build dymaptic.GeoBlazor.slnx

# Build specific configuration
dotnet build dymaptic.GeoBlazor.slnx -c Release
```

### Test
```bash
# Run all tests automatically in the GeoBlazor browser test runner
dotnet run test/dymaptic.GeoBlazor.Test.WebApp/dymaptic.GeoBlazor.Test.WebApp/dymaptic.GeoBlazor.Test.WebApp.csproj /p:RunOnStart=true /p:RenderMode=WebAssembly

# Run non-browser unit tests
dotnet test test/dymaptic.GeoBlazor.Test.Unit/dymaptic.GeoBlazor.Test.Unit.csproj

# Run source-generation tests
dotnet test test/dymaptic.GeoBlazor.SourceGenerator.Tests/dymaptic.GeoBlazor.SourceGenerator.Tests.csproj
```

### TypeScript Development
```bash
# Build TypeScript/JavaScript (from the repo root)
dotnet ./build-tools/build-scripts/ESBuild.cs -- -c Debug
dotnet ./build-tools/build-scripts/ESBuild.cs -- -c Release

# Force a rebuild even if no Scripts/ file changed: add -f
dotnet ./build-tools/build-scripts/ESBuild.cs -- -f

# npm builds (from src/dymaptic.GeoBlazor/)
npm run debugBuild
npm run releaseBuild

# Install npm dependencies (from src/dymaptic.GeoBlazor/)
npm install

# Clear ESBuild locks if build is stuck
dotnet ./build-tools/win-x64/ESBuildClearLocks.dll
```

### Version Management

The version is set in `<GeoBlazorVersion>` in `Directory.Build.props` (repo root). Released versions are on NuGet (`dymaptic.GeoBlazor`). Do not hardcode version numbers in documentation — point to those sources instead.

## Sample Projects

Sample projects are in the separate [GeoBlazor-Samples](https://github.com/dymaptic/GeoBlazor-Samples) repository.
The samples for this library are under `samples/core/` in that repo. When working inside the CodeGen super-repo, GeoBlazor-Samples is checked out beside this repository as the `GeoBlazor-Samples/` submodule.
There is no `samples/` folder in this repository — if one appears locally, it is untracked leftover content, not source.

## Important Notes

### Build Errors
Known issue: ESBuild compilation conflicts with MSBuild static file analysis may cause intermittent build errors when building projects with project references to the library. This is tracked with [Microsoft](https://github.com/dotnet/sdk/issues/49988).

### Development Workflow
1. Changes to TypeScript require running ESBuild (automatic via source generator or manual via `ESBuild.cs`). You should see a popup dialog when this is happening automatically from the source generator.
2. Browser cache should be disabled when testing JavaScript changes
3. Generated code (`.gb.*` files) should never be edited directly. Instead, move code into the matching hand-editable file to "override" the generated code.
4. New sample pages go in the [GeoBlazor-Samples](https://github.com/dymaptic/GeoBlazor-Samples) repository

### Component Development
- Components must have `[ActivatorUtilitiesConstructor]` on parameterless constructor
- Properties should use `{ get; private set; }` pattern
- Child components require `RegisterChildComponent`/`UnregisterChildComponent` implementation
- Required parameters should use `[RequiredProperty]` attribute

### TypeScript/JavaScript Integration
- Complex ArcGIS objects need `buildJs*` / `buildDotNet*` conversion functions, which live alongside each component's own `.ts`/`.gb.ts` files in `Scripts/`
- Null checks required - ArcGIS fails silently with null values
- Use `?? undefined` in constructors or `hasValue()` checks
- Wrapper classes needed for objects with methods

## Dependencies

Do not hardcode dependency versions in docs — look them up at the source:

- .NET SDK — minimum target: `<TargetFramework>` in `src/dymaptic.GeoBlazor/dymaptic.GeoBlazor.csproj`
- Node.js (for TypeScript compilation)
- ArcGIS Maps SDK for JavaScript — current version: `@arcgis/core` in `src/dymaptic.GeoBlazor/package.json`
- ESBuild for TypeScript compilation

## Environment Notes
- **Platform:** When on Windows, use the Windows version (not WSL)
- **Shell:** Use Bash-compatible commands. On Windows this means Git Bash/MSYS2.
- **CRITICAL:** NEVER use `nul` in Bash commands - use `/dev/null` instead
- **Commands:** Use Unix/Bash commands (`ls`, `cat`, `grep`), NOT Windows commands (`dir`, `type`, `findstr`)

## Agents

Specialized Claude Code agent configurations for GeoBlazor development are maintained in the [GeoBlazor-Agents](https://github.com/dymaptic/GeoBlazor-Agents) repository. These provide researcher/developer/reviewer triplets for .NET, JavaScript, TypeScript, GeoBlazor/Code-Gen, C#/JS interop, and MCP development.

### Finding Agents

Agents are available from two locations (check in this order):

1. **Local on disk** — `CLAUDE_CONFIG_DIR` environment variable points to the local config directory. Agent templates live in `$CLAUDE_CONFIG_DIR/agents/` with subdirectories per domain (`dotnet/`, `geoblazor/`, `interop/`, `javascript/`, `typescript/`, `mcp-experts/`).
2. **GitHub** — If not available locally, fetch from `https://github.com/dymaptic/GeoBlazor-Agents`. The `agents/` directory mirrors the local structure. Use `gh api repos/dymaptic/GeoBlazor-Agents/contents/agents` to browse, or clone the repo.

### Key Agent Files

- `AGENTS_REFERENCE.md` — Full catalog with triggers, descriptions, and usage examples
- `agents/DESIGN.md` — Agent system design principles and patterns
- `agents/AGENT_SYSTEM_TEMPLATE.md` — Template for creating new agents

### Agent Workflow

Use the **researcher → developer → reviewer** pattern: research existing patterns and known issues first, then implement, then review. For cross-repository work use `geoblazor-architect`; for C#/JS boundary issues use `interop-architect`.
