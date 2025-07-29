import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'
import { Text } from '../../shared/components/text/text'
import { Button } from '../../shared/components/button/button'

@Component({
  selector: 'app-home',
  imports: [RouterLink, RouterLink, Text, Button],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
