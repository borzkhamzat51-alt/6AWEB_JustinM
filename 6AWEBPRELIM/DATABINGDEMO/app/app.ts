import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataBindingDemo } from './data-binding-demo/data-binding-demo'; // <-- Use DataBindingDemo, not DataBindingDemoComponent

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DataBindingDemo], // <-- Use DataBindingDemo here
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'LAB_DATA_BINDING';
}