import { provideHttpClient } from "@angular/common/http";
import { ApplicationConfig, isDevMode, provideBrowserGlobalErrorListeners } from "@angular/core";
import { provideRouter } from "@angular/router";
import { provideTransloco } from "@jsverse/transloco";
import { routes } from "./app.routes";
import { TranslocoHttpLoader } from "./core/i18n/transloco-loader";

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        provideHttpClient(),
        provideTransloco({
            config: {
                availableLangs: ["en"],
                defaultLang: "en",
                reRenderOnLangChange: false,
                prodMode: !isDevMode(),
            },
            loader: TranslocoHttpLoader,
        }),
    ],
};
