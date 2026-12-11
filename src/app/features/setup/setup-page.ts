import { Component } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";

@Component({
    imports: [TranslocoPipe],
    selector: "app-setup-page",
    styleUrl: "./setup-page.scss",
    template: `<h1>{{ "setup.title" | transloco }}</h1>`,
})
export class SetupPage {}
