import { Component } from '@angular/core';

@Component({
  selector: 'app-missions',
  templateUrl: './missions.html',
})
export class Missions {
  missions = [
    {
      icon: '🏗️',
      title: 'Quality Development',
      desc: 'Promote responsible, high-quality real estate development that enriches communities and stands the test of time.',
      color: 'from-blue-50 to-indigo-50',
    },
    {
      icon: '📈',
      title: 'Market Transparency',
      desc: 'Deliver accurate, data-driven valuations that empower clients to make confident, well-informed decisions.',
      color: 'from-amber-50 to-yellow-50',
    },
    {
      icon: '🌍',
      title: 'Sustainable Growth',
      desc: 'Champion environmentally and economically sustainable projects that benefit future generations.',
      color: 'from-emerald-50 to-teal-50',
    },
    {
      icon: '🔐',
      title: 'Client Protection',
      desc: 'Safeguard our clients\' interests through rigorous due diligence, legal compliance, and fiduciary responsibility.',
      color: 'from-rose-50 to-pink-50',
    },
    {
      icon: '🎓',
      title: 'Knowledge Sharing',
      desc: 'Educate and empower stakeholders by sharing expertise, market insights, and investment best practices.',
      color: 'from-purple-50 to-violet-50',
    },
    {
      icon: '🤲',
      title: 'Community Impact',
      desc: 'Contribute to the social and economic development of Azerbaijan through purposeful real estate activity.',
      color: 'from-cyan-50 to-sky-50',
    },
  ];
}
