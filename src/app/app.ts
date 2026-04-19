import { Component, AfterViewInit } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`main { display: block; }`]
})
export class App implements AfterViewInit {
  constructor(private router: Router) {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => (window as any)['AOS']?.refresh(), 150);
      });
  }

  ngAfterViewInit() {
    (window as any)['AOS']?.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    });
  }
}
