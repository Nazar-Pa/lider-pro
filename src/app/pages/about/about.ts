import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
})
export class About {
  values = [
    { icon: '🎯', title: 'Integrity',     desc: 'We operate with full transparency and ethical standards in every transaction.' },
    { icon: '💡', title: 'Innovation',    desc: 'Leveraging cutting-edge tools and market data to deliver superior results.' },
    { icon: '🌟', title: 'Excellence',    desc: 'Committed to the highest quality of service, from consultation to closing.' },
    { icon: '🤝', title: 'Partnership',   desc: 'Building long-term relationships grounded in trust and mutual success.' },
  ];

  milestones = [
    { year: '2009', event: 'Company founded in Baku, Azerbaijan' },
    { year: '2013', event: 'Expanded into commercial property valuation' },
    { year: '2017', event: 'Launched strategic consulting division' },
    { year: '2021', event: 'Certified by the International Valuation Standards Council' },
    { year: '2024', event: 'Surpassed 500 successful property transactions' },
  ];
}
