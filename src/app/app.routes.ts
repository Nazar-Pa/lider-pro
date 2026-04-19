import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Missions } from './pages/missions/missions';
import { Partners } from './pages/partners/partners';
import { Customers } from './pages/customers/customers';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '',         component: Home,      title: 'Lider Pro | Home' },
  { path: 'about',    component: About,     title: 'About Us | Lider Pro' },
  { path: 'missions', component: Missions,  title: 'Missions | Lider Pro' },
  { path: 'partners', component: Partners,  title: 'Partners | Lider Pro' },
  { path: 'customers',component: Customers, title: 'Customers | Lider Pro' },
  { path: 'contact',  component: Contact,   title: 'Contact Us | Lider Pro' },
  { path: '**',       redirectTo: '' },
];
