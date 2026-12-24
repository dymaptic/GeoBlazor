using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using GeoBlazorMauiAndWeb.Shared.Services;
using GeoBlazorMauiAndWeb.Services;
using System.Reflection;
using dymaptic.GeoBlazor;

namespace GeoBlazorMauiAndWeb.Maui;

public static class MauiProgram
{
    public static MauiApp CreateMauiApp()
    {
        var builder = MauiApp.CreateBuilder();
        builder
            .UseMauiApp<App>()
            .ConfigureFonts(fonts =>
            {
                fonts.AddFont("OpenSans-Regular.ttf", "OpenSansRegular");
            });

        // Add device-specific services used by the GeoBlazorMauiAndWeb.Shared project
        builder.Services.AddSingleton<IFormFactor, FormFactor>();

        builder.Services.AddMauiBlazorWebView();
        Assembly executingAssembly = Assembly.GetExecutingAssembly();

		using Stream stream = executingAssembly
			.GetManifestResourceStream(typeof(MauiProgram), "appsettings.json")!;

		IConfigurationRoot config = new ConfigurationBuilder()
			.AddJsonStream(stream)
			.Build();
		builder.Configuration.AddConfiguration(config);

		builder.Services.AddGeoBlazor(builder.Configuration);

//-:cnd:noEmit
#if DEBUG
        builder.Services.AddBlazorWebViewDeveloperTools();
        builder.Logging.AddDebug();
#endif
//+:cnd:noEmit

        return builder.Build();
    }
}
