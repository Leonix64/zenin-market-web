import { Routes } from "@angular/router";

export const routes: Routes = [
    {
        path: "",
        loadComponent: () =>
            import("./features/scale/scale-page").then((module) => module.ScalePage),
    },
    {
        path: "setup",
        loadComponent: () =>
            import("./features/setup/setup-page").then((module) => module.SetupPage),
    },
    {
        path: "office",
        loadComponent: () =>
            import("./features/office/office-page").then((module) => module.OfficePage),
    },
    { path: "**", redirectTo: "" },
];
