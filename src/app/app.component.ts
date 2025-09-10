import { Component } from '@angular/core';
import {NgxPuzzleEditorComponent} from '@zhongmiao/ngx-puzzle'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgxPuzzleEditorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'test-app';
}
