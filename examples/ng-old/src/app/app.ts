import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router'
import { Header } from './shared/components/header/header'
import { Button } from './shared/components/button/button'
import { Container } from './shared/components/container/container'
import { Scarefold } from './shared/components/scarefold/scarefold'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Header, Button, Container, Scarefold, Scarefold, Scarefold, Button, RouterLink, Button, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
