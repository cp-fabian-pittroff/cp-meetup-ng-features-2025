import { Component, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'

export type TextType = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'ps';

@Component({
  selector: 'app-text',
  imports: [
    NgTemplateOutlet,
  ],
  templateUrl: './text.html',
  styleUrl: './text.scss',
})
export class Text {
  type = input<TextType>('h1');
}
