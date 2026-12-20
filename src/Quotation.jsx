import React from 'react';
import { ContactLinks } from './ContactLinks';
import QuotationForm from './components/QuotationForm';
import './quotation.css';
export default function Quotation() {
  return <section className="wrap split contact-page quotation-page"><aside><small className="eyebrow">Request a quotation</small><h1>Your vision.<br/><em>A tailored solution.</em></h1><p>Every business has different goals and requirements. Tell us what you need, and we will prepare a personalised quotation based on your project scope, deliverables and objectives.</p><a className="btn outline quote-jump" href="#quotation-form">Start your request</a><h2>What happens next?</h2><ol><li>Share your requirements.</li><li>We review your project scope.</li><li>Discuss deliverables and expectations.</li><li>Receive your personalised quotation.</li></ol><ul><li>Solutions tailored to your business.</li><li>Clearly defined project scope.</li><li>Personalised deliverables.</li><li>Direct communication throughout the process.</li><li>Commercial terms confirmed through a project proposal.</li></ul><ContactLinks /></aside><QuotationForm /></section>;
}
