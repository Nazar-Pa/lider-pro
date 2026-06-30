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
    { id: 1, name: 'MIDA', category: 'Investment', logo: 'assets/mida.png' },
    { id: 2, name: 'Kapital Bank', category: 'Finance', logo: 'assets/kapitalbank.png' },
    { id: 3, name: 'ABB Bank', category: 'Finance', logo: 'assets/ABB_Logo.png' },
    { id: 4, name: 'VTB Bank', category: 'Finance', logo: 'assets/VTB.png' },
    { id: 5, name: 'ZiraatBank', category: 'Finance', logo: 'assets/ziraat2.png' },
    { id: 6, name: 'Bank Respublika', category: 'Finance', logo: 'assets/bankrespublika.jpg' },
    { id: 7, name: 'Unibank', category: 'Interior', logo: 'assets/unibank.png' },
    { id: 8, name: 'BankBTB', category: 'Energy', logo: 'assets/bankbtb.png' },
    { id: 9, name: 'AFBBank', category: 'Real Estate', logo: 'assets/afbbank.jpg' },
    { id: 10, name: 'Yelo Bank', category: 'Finance', logo: 'assets/yelobank.jpg' },
  ];
}
