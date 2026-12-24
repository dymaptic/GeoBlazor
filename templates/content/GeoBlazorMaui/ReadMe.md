# Getting Started with the GeoBlazor Maui Template

1. Get an API Key from the [ArcGIS Location Platform](https://location.arcgis.com/). 
2. Place this in your `appsetting.json` file:

   ```json
   {
       "ArcGISApiKey": "YourArcGISApiKey"
   }
   ```


3. Optionally, register at [geoblazor.com/keys](https://geoblazor.com/keys) for a free GeoBlazor registration key.
   The key is not required: without one, GeoBlazor still runs and logs a one-time reminder to register.
   Add the key to `appsettings.json`:

    ```json
        {
            "ArcGISApiKey": "YourArcGISApiKey",
            "GeoBlazor": {
                "RegistrationKey": "YourGeoBlazorRegistrationKey"
            }
        }
    ```

4. Run the project. You should see interactive maps on both the `Home` and `Counter` pages.