import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '500+', label: 'Properties Sold' },
    { value: '320+', label: 'Happy Clients' },
    { value: '50+', label: 'Trusted Partners' },
  ];

  services = [
    {
      icon: '🏢',
      title: 'Əmlak Satışları',
      desc: 'İnvestisiya məqsədlərinizə uyğunlaşdırılmış premium yaşayış və kommersiya mülkləri.',
    },
    {
      icon: '📊',
      title: 'Qiymətləndirmə və Dəyərləndirmə',
      desc: 'Ən son bazar kəşfiyyatından istifadə edərək dəqiq, sertifikatlı əmlak qiymətləndirmələri.',
    },
    {
      icon: '🤝',
      title: 'Strateji Konsaltinq',
      desc: 'Tikinti şirkətləri, investorlar və korporativ daşınmaz əmlak portfelləri üçün ekspert rəhbərliyi.',
    },
  ];

  partners = [
    { id: 1, name: 'MIDA', category: 'Investment', initials: 'MD', color: '#1B3A6B' },
    { id: 2, name: 'Kapital Bank', category: 'Finance', initials: 'KB', color: '#0a5c36' },
    { id: 3, name: 'ABB Bank', category: 'Finance', initials: 'AB', color: '#c8272d' },
    { id: 4, name: 'VTB Bank', category: 'Finance', initials: 'VT', color: '#003087' },
    { id: 5, name: 'ZiraatBank', category: 'Finance', initials: 'ZB', color: '#1a1a1a' },
    { id: 6, name: 'Baku Respublika', category: 'Construction', initials: 'BR', color: '#7b3f00' },
    { id: 7, name: 'Unibank', category: 'Interior', initials: 'UB', color: '#2d6a4f' },
    { id: 8, name: 'BankBTB', category: 'Energy', initials: 'BB', color: '#4a235a' },
    { id: 9, name: 'AFBBank', category: 'Real Estate', initials: 'AB', color: '#b5451b' },
    { id: 10, name: 'yelobank', category: 'Energy', initials: 'YB', color: '#0077b6' },
  ];
}
