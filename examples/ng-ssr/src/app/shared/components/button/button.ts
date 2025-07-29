import { Component, computed, input } from '@angular/core'

export type ButtonType = 'primary-s' | 'primary-m' | 'primary-l' | 'secondary-s' | 'secondary-m' | 'secondary-l'

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss'
})
export class Button {
  label = input.required<string>()
  type = input<ButtonType>('primary-m')
  stretch = input<boolean>(false)

  stretchClass = computed(() => {
    if (!this.stretch()) {
      return '';
    }
    return 'w-full'
  })
}
