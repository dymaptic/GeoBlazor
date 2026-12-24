#if (IndividualLocalAuth)
using GeoBlazorMauiAndWeb.Web.Client;
using Microsoft.AspNetCore.Components.Authorization;
#endif
using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using GeoBlazorMauiAndWeb.Shared.Services;
using GeoBlazorMauiAndWeb.Web.Client.Services;
using dymaptic.GeoBlazor;

namespace GeoBlazorMauiAndWeb.Web.Client;

class Program
{
    static async Task Main(string[] args)
    {
        var builder = WebAssemblyHostBuilder.CreateDefault(args);

        // Add device-specific services used by the GeoBlazorMauiAndWeb.Shared project
        builder.Services.AddSingleton<IFormFactor, FormFactor>();

        #if (IndividualLocalAuth)
        builder.Services.AddAuthorizationCore();
        builder.Services.AddCascadingAuthenticationState();
        builder.Services.AddSingleton<AuthenticationStateProvider, PersistentAuthenticationStateProvider>();

        #endif
        builder.Services.AddGeoBlazor(builder.Configuration);

        await builder.Build().RunAsync();
    }
}
