import { Component } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";

@Component({
    imports: [TranslocoPipe],
    selector: "app-office-page",
    styleUrl: "./office-page.scss",
    template: `<h1>{{ "office.title" | transloco }}</h1>`,
})
export class OfficePage {}
