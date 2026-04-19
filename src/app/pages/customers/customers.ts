import { Component } from '@angular/core';

interface Testimonial {
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  text: string;
  rating: number;
  project: string;
}

@Component({
  selector: 'app-customers',
  templateUrl: './customers.html',
})
export class Customers {
  testimonials: Testimonial[] = [
    {
      name: 'Əli Məmmədov',
      role: 'Business Owner',
      initials: 'ƏM',
      avatarColor: '#1B3A6B',
      text: 'Lider Pro found us the ideal commercial space within weeks. Their deep market knowledge and professional approach exceeded every expectation. I would recommend them without hesitation.',
      rating: 5,
      project: 'Commercial Office, Baku',
    },
    {
      name: 'Nigar Həsənova',
      role: 'Private Investor',
      initials: 'NH',
      avatarColor: '#C8A855',
      text: 'The valuation report provided by Lider Pro was comprehensive and accurate. It gave us complete confidence before signing the deal. Exceptional service from start to finish.',
      rating: 5,
      project: 'Residential Portfolio Valuation',
    },
    {
      name: 'Kamran Əliyev',
      role: 'Property Developer',
      initials: 'KƏ',
      avatarColor: '#2D5FA6',
      text: 'Their consulting team helped us navigate a complex development project with clear guidance and strategic insight. We delivered on time and within budget thanks to Lider Pro.',
      rating: 5,
      project: 'Mixed-Use Development, Sumqayıt',
    },
    {
      name: 'Leyla Sultanova',
      role: 'Corporate Relocations Manager',
      initials: 'LS',
      avatarColor: '#0a5c36',
      text: 'We relocated our headquarters with zero disruption — Lider Pro managed every detail. Their responsiveness and attention to our requirements made the entire process seamless.',
      rating: 5,
      project: 'Corporate HQ Relocation, Baku',
    },
    {
      name: 'Rauf Babayev',
      role: 'Family Home Buyer',
      initials: 'RB',
      avatarColor: '#b5451b',
      text: 'As first-time buyers, we were nervous. The Lider Pro team guided us through each step patiently and transparently. We found our dream home and felt supported the whole way.',
      rating: 5,
      project: 'Residential Purchase, Khazar',
    },
    {
      name: 'Günel İsmayılova',
      role: 'Hotel Chain Executive',
      initials: 'Gİ',
      avatarColor: '#4a235a',
      text: 'Lider Pro\'s market analysis for our new hotel site was thorough and insightful. Their industry connections and negotiation skills saved us significant cost on the acquisition.',
      rating: 5,
      project: 'Hospitality Site Acquisition',
    },
  ];

  clientLogos = [
    'PASHA Holding', 'Kapital Bank', 'SOCAR', 'Silk Way', 'ABB Bank',
    'Azərenerji', 'Baku Steel', 'Eden Court',
  ];
}
