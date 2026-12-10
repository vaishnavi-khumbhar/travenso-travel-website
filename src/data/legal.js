/**
 * Legal pages — text supplied by the client (December 2026).
 * Keep wording as provided; edit here to update the pages.
 */
const CONTACT = {
  name: 'Travenso Travel',
  address: '315C, Amanora Chambers, Magarpatta Road, Hadapsar, Pune 411028, India',
  email: 'hello@travensotravel.com',
  phone: '+91 91565 41919',
  website: 'www.travensotravel.com',
};

export const LEGAL = {
  privacy: {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy',
    description: 'How Travenso Travel collects, uses, shares and protects your personal details when you enquire or book with us.',
    intro: 'Travenso Travel values your trust and takes your privacy seriously. This policy describes how we handle and protect your personal details.',
    sections: [
      { h: 'Data We Collect', ul: ['Personal details like name, email, phone, address, and payment info when you book or enquire.', 'Website usage data (IP, browser, pages visited).', 'Cookies to enhance user experience.'] },
      { h: 'How We Use It', p: ['We use your data to process bookings, send confirmations, improve our services, prevent fraud, and—if you consent—share travel offers.'] },
      { h: 'Data Sharing', p: ['We may share information with airlines, hotels, and trusted partners only to complete your booking or meet legal requirements. We never sell your data.'] },
      { h: 'Data Security', p: ['We use secure systems to protect your data, though no method is completely risk-free.', 'Always use trusted networks when sharing information online.'] },
      { h: 'Your Rights', p: ['You may request access, correction, or deletion of your data anytime by contacting us.'] },
      { h: 'Retention & Updates', p: ['We keep data as long as needed for bookings or legal reasons.', 'This policy may be updated occasionally—check this page for the latest version.'] },
    ],
    contact: CONTACT,
  },
  terms: {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    seoTitle: 'Terms & Conditions',
    description: 'Terms and conditions for using the Travenso Travel website and booking flights, hotels, visas, tours and holiday packages.',
    intro: 'Welcome to Travenso Travel. By using our website and services, you agree to the following Terms & Conditions. Please read them carefully.',
    sections: [
      { h: 'Services', p: ['Travenso Travel provides bookings for flights, hotels, visas, tours, and holiday packages. We act as an intermediary between you and service providers.'] },
      { h: 'Bookings & Payments', p: ['Bookings are confirmed only after full or partial payment. Prices may change before confirmation. If payment fails or is delayed, your booking may be cancelled.'] },
      { h: 'Cancellations & Refunds', p: ['Cancellations must be emailed to us. Refunds depend on airline, hotel, or supplier policies. Some bookings may be non-refundable. Service charges may apply.'] },
      { h: 'Changes', p: ['Date or name changes after confirmation depend on availability and supplier terms. Extra charges may apply.'] },
      { h: 'Your Responsibilities', p: ['Provide accurate details and ensure you meet all travel requirements such as visa, passport validity, and insurance. We’re not responsible for denial of entry or travel delays caused by missing documents.'] },
      { h: 'Third-Party Services', p: ['We rely on independent suppliers for travel arrangements. Travenso Travel is not liable for their errors, delays, or failures beyond our control.'] },
      { h: 'Limitation of Liability', p: ['Our liability is limited to the amount you paid for the specific booking. We’re not responsible for indirect losses, delays, or events beyond our control.'] },
      { h: 'Intellectual Property', p: ['All content on this site belongs to Travenso Travel. No part may be reproduced without permission.'] },
      { h: 'Governing Law', p: ['These Terms are governed by Indian law, and disputes will fall under the courts of Pune, Maharashtra.'] },
    ],
    contact: CONTACT,
  },
};