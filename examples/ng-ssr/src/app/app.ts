import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router'
import { Scarefold } from './shared/components/scarefold/scarefold'
import { Header } from './shared/components/header/header'
import { Container } from './shared/components/container/container'
import { Button } from './shared/components/button/button'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Scarefold, Header, Container, Button, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'ng-ssr';
}
