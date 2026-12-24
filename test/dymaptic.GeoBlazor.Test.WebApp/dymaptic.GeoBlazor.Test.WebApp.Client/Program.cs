using dymaptic.GeoBlazor;
using dymaptic.GeoBlazor.Test.Blazor.Shared.Logging;
using dymaptic.GeoBlazor.Test.WebApp.Client;
using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using Microsoft.Extensions.Hosting;


var builder = WebAssemblyHostBuilder.CreateDefault(args);

builder.Configuration.AddInMemoryCollection();
builder.Services.AddGeoBlazor(builder.Configuration);
builder.Services.AddScoped<IHostApplicationLifetime, WasmApplicationLifetime>();

builder.Services.AddHttpClient<WasmApplicationLifetime>(client =>
    client.BaseAddress = new Uri(builder.HostEnvironment.BaseAddress));
builder.Services.AddScoped<ITestLogger, ClientTestLogger>();

builder.Services.AddHttpClient<ClientTestLogger>(client =>
    client.BaseAddress = new Uri(builder.HostEnvironment.BaseAddress));

await builder.Build().RunAsync();