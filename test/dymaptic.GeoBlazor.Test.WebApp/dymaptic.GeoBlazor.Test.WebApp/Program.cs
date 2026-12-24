using dymaptic.GeoBlazor;
using dymaptic.GeoBlazor.Test.Blazor.Shared.Components;
using dymaptic.GeoBlazor.Test.Blazor.Shared.Fixtures;
using dymaptic.GeoBlazor.Test.Blazor.Shared.Logging;
using dymaptic.GeoBlazor.Test.WebApp;
using dymaptic.GeoBlazor.Test.WebApp.Client;
using dymaptic.GeoBlazor.Test.WebApp.Components;
using System.Text.Json;


try
{
    WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

    // Load the Static Web Assets manifest even outside Development so RCL _content/... assets
    // resolve when running against build (non-published) output in Release.
    builder.WebHost.UseStaticWebAssets();

    // CreateBuilder loads user secrets only in Development. Outside it, add them, then re-add environment
    // variables and the command line so those still override secrets: the harness passes the live
    // ArcGISApiKey as an environment variable, and a stale key in secrets must not win.
    if (!builder.Environment.IsDevelopment())
    {
        builder.Configuration.AddUserSecrets<Program>(optional: true);
        builder.Configuration.AddEnvironmentVariables();
        builder.Configuration.AddCommandLine(args);
    }

    // Add services to the container.
    builder.Services.AddRazorComponents(options => options.DetailedErrors = true)
        .AddInteractiveServerComponents(options => options.DetailedErrors = true)
        .AddInteractiveWebAssemblyComponents();

    builder.Services.AddGeoBlazor(builder.Configuration);
    builder.Services.AddScoped<ITestLogger, ServerTestLogger>();
    builder.Services.AddProxyHttpClient();
    builder.Services.AddMemoryCache();

    WebApplication app = builder.Build();

    // Configure the HTTP request pipeline.
    if (app.Environment.IsDevelopment())
    {
        app.UseWebAssemblyDebugging();
    }
    else
    {
        app.UseExceptionHandler("/Error", createScopeForErrors: true);

        // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
        app.UseHsts();
    }

    app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
    app.UseHttpsRedirection();

    app.UseStaticFiles();
    app.MapStaticAssets();

    app.UseAntiforgery();

    app.MapRazorComponents<App>()
        .AddInteractiveServerRenderMode()
        .AddInteractiveWebAssemblyRenderMode()
        .AddAdditionalAssemblies(typeof(Routes).Assembly,
            typeof(TestRunnerBase).Assembly);

    app.MapTestLogger();
    app.MapApplicationManagement();

    app.MapProxies();

    NestedSublayerMapServerFixture.MapEndpoints(
        (route, json) => app.MapGet(route, () => Results.Content(json, "application/json")),
        (route, tile) => app.MapGet(route, () => Results.Bytes(tile, "image/png")));

    app.Run();

    return 0;
}
catch (Exception ex)
{
    if (ex is HostAbortedException)
    {
        Console.WriteLine($"{ex}, {JsonSerializer.Serialize(ex.Data)}");
    }

    Console.WriteLine($"Host terminated unexpectedly, {ex}");

    return 1;
}
