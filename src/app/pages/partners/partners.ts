import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Partner {
  id: number;
  name: string;
  category: string;
  initials: string;
  color: string;
}

@Component({
  selector: 'app-partners',
  imports: [RouterLink],
  templateUrl: './partners.html',
})
export class Partners {
  partners: Partner[] = [
    { id: 1,  name: 'PASHA Holding',    category: 'Investment',   initials: 'PH', color: '#1B3A6B' },
    { id: 2,  name: 'Kapital Bank',     category: 'Finance',      initials: 'KB', color: '#0a5c36' },
    { id: 3,  name: 'ABB Bank',         category: 'Finance',      initials: 'AB', color: '#c8272d' },
    { id: 4,  name: 'SOCAR',            category: 'Energy',       initials: 'SC', color: '#003087' },
    { id: 5,  name: 'Silk Way Group',   category: 'Logistics',    initials: 'SW', color: '#1a1a1a' },
    { id: 6,  name: 'Baku Steel',       category: 'Construction', initials: 'BS', color: '#7b3f00' },
    { id: 7,  name: 'Embawood',         category: 'Interior',     initials: 'EW', color: '#2d6a4f' },
    { id: 8,  name: 'Nobel Oil',        category: 'Energy',       initials: 'NO', color: '#4a235a' },
    { id: 9,  name: 'Eden Court',       category: 'Real Estate',  initials: 'EC', color: '#b5451b' },
    { id: 10, name: 'Azərenerji',       category: 'Energy',       initials: 'AE', color: '#0077b6' },
  ];

  stats = [
    { value: '50+',  label: 'Active Partners' },
    { value: '12',   label: 'Countries Represented' },
    { value: '15+',  label: 'Years of Collaboration' },
    { value: '200+', label: 'Joint Projects' },
  ];
}
