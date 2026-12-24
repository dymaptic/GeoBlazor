# GeoBlazor .NET Automation Tests

.NET-based automated browser testing for GeoBlazor using MSTest and Playwright. Tests are auto-generated from test
component files using a source generator.

## Quick Start

```bash
# Playwright browsers are installed automatically on first test run

# Run all unattended stages (excludes AutomationExclude)
dotnet ./build-tools/build-scripts/GBTest.cs --no-dialog

# Run with specific test filter
dotnet test --filter "FullyQualifiedName~FeatureLayerTests"

# Run the unattended web suite (excludes AutomationExclude)
dotnet ./build-tools/build-scripts/GBTest.cs --filter web --no-dialog

# Explicitly run tests that need prepared interactive prerequisites
dotnet ./build-tools/build-scripts/GBTest.cs --filter "TestCategory~AutomationExclude"
```

## Configuration

Configuration is loaded from multiple sources (in order of precedence):

1. Environment variables
2. `.env` file in the test project directory
3. `appsettings.json` / `appsettings.{Environment}.json`
4. User secrets

### Required Environment Variables

```env
# ArcGIS API credentials
ARCGIS_API_KEY=your_api_key
```

### Optional GeoBlazor key

V5 does not require a GeoBlazor key. Without one the library logs a registration message once and keeps running.
Either name below is accepted, or neither.

```env
GEOBLAZOR_CORE_LICENSE_KEY=your_core_license_key
GEOBLAZOR_LICENSE_KEY=your_pro_license_key
```

`GEOBLAZOR_PRO_LICENSE_KEY` is accepted as an alias for `GEOBLAZOR_LICENSE_KEY`. `.env` is gitignored, so a git
worktree has none: the harness falls back to the exact file named by `GEOBLAZOR_ENV_FILE`, then to the same path
in the primary checkout when the worktree is linked. A configured override that does not exist fails plainly.

### Optional Configuration

| Variable            | Default                  | Description                                              |
|---------------------|--------------------------|----------------------------------------------------------|
| `RENDER_MODE`       | `Server`                 | Browser lane: `Server` or `WebAssembly` (see below)      |
| `USE_CONTAINER`     | `false`                  | Run test app in Docker container instead of locally      |
| `FORCE_BUILD`       | `false`                  | Force rebuild of Docker container                        |
| `HTTPS_PORT`        | `9443`                   | HTTPS port for test app                                  |
| `HTTP_PORT`         | `8080`                   | HTTP port for test app                                   |
| `TEST_APP_URL`      | `https://localhost:9443` | Test app URL                                             |
| `BROWSER_POOL_SIZE` | `2` (CI) / `4` (local)   | Maximum concurrent browser instances                     |
| `WEB_TEST_TIMEOUT_MINUTES` | `3` (Server) / `5` (WebAssembly) | Budget for one test's page drive; a slow WASM page is cancelled at this point |

### WebAssembly lane

The suite runs in Server mode unless you ask for WebAssembly, either with the GBTest flag or the variable:

```bash
dotnet ./build-tools/win-x64/GBTest.dll --filter web --render-mode WebAssembly --no-dialog
RENDER_MODE=WebAssembly dotnet ./build-tools/win-x64/GBTest.dll --filter web --no-dialog
```

The flag wins over an ambient `RENDER_MODE`. Any value other than `Server`, `WebAssembly`, or `wasm` stops the run
instead of falling back to Server, so a typo cannot report a Server run as a WebAssembly one.

The WebAssembly client cannot see the server's configuration. It reads only the settings files in its own
`dymaptic.GeoBlazor.Test.WebApp.Client/wwwroot`, and only those that were present when it was built. So in local
mode the harness writes `ARCGIS_API_KEY` (and the license key, when one is configured) into that folder's
`appsettings.json` before it builds the web app, and puts the file back when the run ends:

- A file that was not there before is deleted; an existing one is merged into and restored byte for byte.
- The restore runs in assembly cleanup, on Ctrl-C, and on process exit. A file left by a killed run carries a
  `GeoBlazorTestHarness` property, and the next local run deletes it before building, in either lane.
- The run stops before writing if `ARCGIS_API_KEY` is missing, or if Git reports that the file is not ignored.
- The key is never written to the log; only the file path is.

Container mode needs none of this: the `Dockerfile` already writes the client's settings at image build time.

## How It Works

### Reading a failure

Read failures from `test-run.log` in this directory, which the harness writes and rewrites on every run. The web
app logs its own outcome for every test attempt:

- `Test Failed: <ClassName>.<TestMethodName>` followed by the exception and the test's own result output, which is
  where an in-page assertion failure shows up. The harness only sees the `Passed: 0` counter, and its scrape of the
  page's result container comes back with the button row alone, so the app log is the reliable source.
- `Test Finished: <ClassName>.<TestMethodName>: passed|failed|inconclusive`. A test that logs `Running test` and
  never logs `Finished` is hanging rather than asserting. Several browser pages share this one server, so the test
  name is part of every message for attribution.

The harness's own failure list (`FAILED TEST DETAILS` in the run output) adds the Playwright failure and the page's
console output. When a widget assertion fails, its message carries a composed-tree summary of the `arcgis-*`
elements on the page, which distinguishes "nothing rendered" from "rendered outside the light DOM".

### Which tests are counted

Each stage's denominator holds the tests that stage's MSTest host actually runs, so a failure can never land
outside the count. GBTest passes `TestCategory!~AutomationExclude` to the host by default, including runs with
no filter and the normal `--filter web` command.
Tests that need something unattended automation cannot supply, such as interactive permission or a prepared
credential, are therefore absent from discovery, execution, and the reported denominator.

In a prepared interactive environment, select those tests explicitly with
`--filter "TestCategory~AutomationExclude"`. A positive category filter is an opt-in: the harness keeps the
selected tests in its denominator and reports their outcomes normally.

A filter whose every match is excluded is reported as such rather than as "no tests found", and the run stops:
the tests exist, and the unattended exclusion dropped them on purpose, so the message names them and points at
the opt-in filter. That case looks the same as a typo only if you cannot see which of the two happened.

The harness itself runs from a compiled script at `build-tools/<platform>/GBTest.dll`. A change to
`build-tools/build-scripts/GBTest.cs` or `build-tools/utilities/BrowserTestFilter.cs` has no effect until
ScriptBuilder rebuilds that file (`dotnet build-tools/build-scripts/ScriptBuilder.cs GBTest.cs`), and GBTest
now warns on startup when its binary is older than either source. A stale binary is not cosmetic: one passed
no filter at all, so a `--filter web` run discovered and executed every test in the assembly, the excluded
ones included.

An inconclusive test is the only expected failure. The browser test calls `Assert.Inconclusive` when its own
prerequisites are missing, which is a skip for automation rather than a defect: the harness records the test as
inconclusive, leaves it out of the pass count, and does not fail the run for it. Every other failure is reported,
and `PASSED TESTS: n / total` accounts for it.

### Architecture

```
+----------------------------------------------------------+
|  MSTest + Source Generator                               |
|  - Auto-generates test classes from Blazor components    |
|  - Discovers tests from Core.Test.Blazor.Shared          |
+----------------------------+-----------------------------+
                             |
                             v
+----------------------------------------------------------+
|  Browser Pool                                            |
|  - Manages pool of reusable Chromium instances           |
|  - Limits concurrent browsers to prevent resource        |
|    exhaustion (configurable via BROWSER_POOL_SIZE)       |
|  - Health checks and automatic browser recycling         |
+----------------------------+-----------------------------+
                             |
                             v
+----------------------------------------------------------+
|  GeoBlazorTestClass (Playwright)                         |
|  - Checks out browser from pool                          |
|  - Launches Chromium with GPU/WebGL2 support             |
|  - Navigates to test pages                               |
|  - Clicks "Run Test" button                              |
|  - Waits for pass/fail result                            |
|  - Returns browser to pool                               |
+----------------------------+-----------------------------+
                             |
                             v
+----------------------------------------------------------+
|  Test App (local dotnet run or Docker)                   |
|  - dymaptic.GeoBlazor.Test.WebApp                   |
|  - Ports: 8080 (HTTP), 9443 (HTTPS)                      |
+----------------------------------------------------------+
```

### Browser Pooling

To prevent resource exhaustion when running many parallel tests, the framework uses a browser pool:

- **Pool Size**: Configurable via `BROWSER_POOL_SIZE` (default: 2 in CI, 4 locally)
- **Checkout/Return**: Tests check out a browser, use it, then return it to the pool
- **Health Checks**: Browsers are validated before reuse; unhealthy browsers are replaced
- **Automatic Cleanup**: Failed browsers are disposed and replaced with fresh instances
- **Semaphore-based**: Uses `SemaphoreSlim` to limit concurrent browser creation

This prevents the "Your computer has run out of resources" errors that can occur when many browsers are launched
simultaneously.

### Test Discovery (Source Generator)

Tests are automatically discovered and generated from Blazor component files:

1. The source generator scans `dymaptic.GeoBlazor.Test.Blazor.Shared/Components/` for test components
2. For each test class, it generates an MSTest class with `[DynamicData]` test methods
3. Generated test classes are prefixed `CORE_`

### Test Execution Flow

1. **Assembly Initialize**:
    - Installs Playwright browsers if needed (via `Microsoft.Playwright.Program.Main`)
    - Starts test app (locally via `dotnet run` or in Docker)
    - Waits up to 8 minutes for app to be ready
2. **Per Test**:
    - Checks out browser from pool (up to 3 minute wait)
    - Creates new browser context with GPU-enabled Chromium, with the `geolocation` permission granted and
      the position pinned to Redlands, California, so a widget that asks the browser for a location gets a
      deterministic answer instead of a permission prompt nobody can answer
    - Navigates to `{TestAppUrl}?testFilter={TestName}&renderMode={RenderMode}`
    - Clicks section toggle and "Run Test" button
    - Waits for "Passed: 1" indicator (up to 120 seconds)
    - Retries up to 3 times on failure
    - Returns browser to pool
3. **Assembly Cleanup**:
    - Disposes browser pool
    - Stops test app/container
    - Kills orphaned processes

### WebGL2 Requirements

The ArcGIS Maps SDK for JavaScript requires WebGL2. The test framework:

- Launches Chromium locally with GPU-enabling flags
- Uses flags: `--ignore-gpu-blocklist`, `--enable-webgl`, `--enable-webgl2-compute-context`
- Local GPU provides WebGL2 acceleration

## Running Modes

### Local Mode (Default)

Tests start the appropriate test web application directly:

```bash
dotnet test
```

The test framework will:

1. Start `dotnet run` on the test web app
2. Wait for HTTP response on the configured port (up to 8 minutes)
3. Run tests against the local app
4. Stop the app after tests complete

### Container Mode

Run the test app in Docker for CI/CD environments:

```bash
dotnet test -e USE_CONTAINER=true
```

This uses Docker Compose with:

- `docker-compose-core.yml` - web tests

## Parallel Execution

Tests run in parallel at the method level (configured via `[Parallelize(Scope = ExecutionScope.MethodLevel)]`). The
browser pool ensures that only a limited number of browsers run concurrently, preventing resource exhaustion while
maintaining parallelism.

## Project Structure

```
dymaptic.GeoBlazor.Test.Automation/
├── GeoBlazorTestClass.cs      # Base test class with Playwright integration
├── TestConfig.cs              # Configuration and test app lifecycle
├── BrowserPool.cs             # Thread-safe browser instance pooling
├── BrowserService.cs          # Browser instance management
├── DotEnvFileSource.cs        # .env file configuration provider
├── SourceGeneratorInputs.targets  # MSBuild targets for source gen inputs
├── docker-compose-core.yml    # Docker config for Core tests
└── .env                       # Local configuration (not in git)

dymaptic.GeoBlazor.Test.Automation.SourceGeneration/
└── GenerateTests.cs           # Source generator for test classes
```

## Troubleshooting

### Playwright browsers not installed

Browsers are installed automatically during `AssemblyInitialize`. If issues occur:

```bash
# Manual installation via PowerShell
pwsh bin/Debug/net10.0/playwright.ps1 install chromium
# or after Release build:
pwsh bin/Release/net10.0/playwright.ps1 install chromium
```

### Port already in use

The test framework automatically kills processes on the configured HTTPS port before starting. If issues persist:

```bash
# Windows (PowerShell)
Get-NetTCPConnection -LocalPort 9443 -State Listen |
    Select-Object -ExpandProperty OwningProcess |
    ForEach-Object { Stop-Process -Id $_ -Force }

# Linux/macOS
lsof -i:9443 | awk '{if(NR>1)print $2}' | xargs -r kill -9
```

### Container startup issues

```bash
# Check container status
docker compose -f docker-compose-core.yml ps

# View container logs
docker compose -f docker-compose-core.yml logs test-app

# Rebuild and restart
docker compose -f docker-compose-core.yml down
docker compose -f docker-compose-core.yml up -d --build
```

### Resource exhaustion / "Out of resources" errors

If you see errors about resources being exhausted:

1. **Reduce pool size**: Set `BROWSER_POOL_SIZE=1` to run one browser at a time
2. **Check system resources**: Ensure adequate RAM and CPU available
3. **Close other applications**: Browsers are memory-intensive

### Test timeouts

Tests have the following timeouts:

- App startup wait: 8 minutes (240 attempts x 2 seconds)
- Browser checkout from pool: 3 minutes
- Page navigation: 60 seconds
- Button clicks: 120 seconds
- Pass/fail visibility: 120 seconds

If tests consistently timeout, check:

- Test app startup in container logs or console
- WebGL availability (browser console for errors)
- Network connectivity to test endpoints
- Browser pool availability (may be waiting for a browser)

### Debugging test failures

Console and error messages from the browser are captured and logged:

- Console messages appear in test output on success
- Error messages appear in test output on failure

To see browser activity, you can modify `_launchOptions` in `GeoBlazorTestClass.cs` to add `Headless = false`.

## Writing New Tests

1. Create a new Blazor component in `dymaptic.GeoBlazor.Test.Blazor.Shared/Components/`
2. Add test methods with `[TestMethod]` attribute
3. The source generator will automatically create corresponding MSTest methods
4. Run `dotnet build` to regenerate test classes

Example test component structure:

```razor
@inherits TestRunnerBase

[TestMethod]
public async Task MyNewTest()
{
    // Test implementation
    await PassTest();
}
```

## GitHub Actions Integration

The test framework is integrated with GitHub Actions workflows for both Core and Pro repositories.

### Core Repository Workflows

Located in `.github/workflows/`:

- **tests.yml**: Dedicated test workflow
    - Runs on self-hosted Windows runner with GPU
    - Uses container mode (`USE_CONTAINER=true`)
    - Uploads TRX test results as artifacts

- **dev-pr-build.yml**: PR validation
    - Builds and tests on pull requests
    - Uses self-hosted runner for Playwright tests

### Pro Repository Workflows

Located in `GeoBlazor.Pro/.github/workflows/`:

- **tests.yml**: Pro test workflow
    - Similar to Core but includes Pro license
    - Tests Pro-specific features

- **dev-pr-build.yml**: Pro PR validation
    - Builds Pro components
    - Runs Pro test suite

### Self-Hosted Runner Requirements

The GitHub Actions workflows use self-hosted Windows runners because:

1. **GPU Required**: ArcGIS Maps SDK requires WebGL2/GPU acceleration
2. **Resource Intensive**: Browser tests need significant RAM
3. **License Keys**: Optional in V5, so the workflow passes none

Runner setup requirements:

- Windows with GPU (for WebGL2)
- Docker Desktop installed
- .NET SDK installed
- Playwright browsers accessible

### Example Workflow Configuration

```yaml
# Example GitHub Actions step
- name: Run Tests
  run: dotnet test --logger "trx;LogFileName=test-results.trx"
  env:
    ARCGIS_API_KEY: ${{ secrets.ARCGIS_API_KEY }}
    USE_CONTAINER: true
    BROWSER_POOL_SIZE: 2

- name: Upload Test Results
  uses: actions/upload-artifact@v4
  if: always()
  with:
    name: test-results
    path: "**/*.trx"
```
