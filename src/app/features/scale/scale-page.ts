import { Component } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";

@Component({
    imports: [TranslocoPipe],
    selector: "app-scale-page",
    styleUrl: "./scale-page.scss",
    template: `<h1>{{ "scale.title" | transloco }}</h1>`,
})
export class ScalePage {}
