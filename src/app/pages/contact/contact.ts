import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
})
export class Contact {
  submitted = false;
  loading = false;

  form: ContactForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  };

  contactInfo = [
    { icon: '📍', label: 'Address', value: 'Bakı ş. H.Seyidbəyli 28' },
    { icon: '📞', label: 'Phone', value: '+994 50 320 32 03' },
    { icon: '✉️', label: 'Email', value: 'info@liderpro.az' },
    { icon: '🕐', label: 'Hours', value: 'Mon–Fri: 09:00 – 18:00' },
  ];

  onSubmit() {
    if (!this.form.name || !this.form.email || !this.form.message) return;
    this.loading = true;
    // Simulate network request
    setTimeout(() => {
      this.loading = false;
      this.submitted = true;
    }, 1500);
  }

  reset() {
    this.submitted = false;
    this.form = { name: '', email: '', phone: '', subject: '', message: '' };
  }
}
