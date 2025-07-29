import { Component, computed, ElementRef, inject, input } from '@angular/core'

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
  stretch = input(false, {
    transform: (value: string|boolean) => {
      if (typeof value === 'string') {
        return value === 'true' || value === '1' || value === '';
      }
      return !!value;
    }
  })

  el = inject(ElementRef).nativeElement as HTMLButtonElement

  stretchClass = computed(() => {
    if (!this.stretch()) {
      return '';
    }
    return 'w-full'
  })
}
