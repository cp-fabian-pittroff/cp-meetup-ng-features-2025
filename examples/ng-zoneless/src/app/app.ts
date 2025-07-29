import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink, RouterOutlet } from '@angular/router'
import { Scarefold } from './shared/components/scarefold/scarefold'
import { Header } from './shared/components/header/header'
import { Container } from './shared/components/container/container'
import { Button } from './shared/components/button/button'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Scarefold, Header, Container, Button, Button, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected title = 'ng-zoneless';
}
