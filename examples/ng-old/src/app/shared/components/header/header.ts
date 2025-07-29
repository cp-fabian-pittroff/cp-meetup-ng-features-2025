import { Component, input } from '@angular/core'

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    'class': 'bg-white shadow-xs'
  }
})
export class Header {
  appName = input<string>()
}
