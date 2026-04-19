import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class Header implements OnInit {
  isScrolled = false;
  menuOpen = false;

  navItems: NavItem[] = [
    { label: 'Haqqımızda', path: '/about' },
    { label: 'Missiyamız', path: '/missions' },
    { label: 'Partnyorlarımız', path: '/partners' },
    { label: 'Müştərilərimiz', path: '/customers' },
    { label: 'Bizimlə Əlaqə', path: '/contact' },
  ];

  ngOnInit() {
    this.isScrolled = window.scrollY > 50;
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }
}
