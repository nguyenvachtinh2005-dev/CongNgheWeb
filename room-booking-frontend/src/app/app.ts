import { Component } from '@angular/core';

import {
  RouterOutlet
} from '@angular/router';

import {
  CommonModule
} from '@angular/common';

import {
  Header
} from "./homepage/header/header";

import {
  Footer
} from "./homepage/footer/footer";

@Component({

  selector: 'app-root',

  standalone: true,

  imports: [
    CommonModule,
    RouterOutlet,
    Header,
    Footer
  ],

  templateUrl: './app.html',

  styleUrl: './app.css'

})

export class App {

}