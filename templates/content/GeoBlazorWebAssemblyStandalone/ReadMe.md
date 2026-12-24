# Getting Started with the GeoBlazor WebAssembly Standalone Template

1. Get an API Key from the [ArcGIS Location Platform](https://location.arcgis.com/). 
2. Place this in your `wwwroot/appsettings.Development.json` file:

   ```json
   {
       "ArcGISApiKey": "YourArcGISApiKey"
   }
   ```

3. Optionally, register at [geoblazor.com/keys](https://geoblazor.com/keys) for a free GeoBlazor registration key.
   The key is not required: without one, GeoBlazor still runs and logs a one-time reminder to register.
   Add the key to the `appsettings.Development.json` file:

    ```json
        {
            "ArcGISApiKey": "YourArcGISApiKey",
            "GeoBlazor": {
                "RegistrationKey": "YourGeoBlazorRegistrationKey"
            }
        }
    ```

4. Run the project. You should see interactive maps on both the `Home` and `Counter` pages.