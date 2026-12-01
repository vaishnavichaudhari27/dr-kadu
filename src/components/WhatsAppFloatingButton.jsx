import { useState } from 'react';
import { CLINIC_INFO } from '../data/clinicData';

/**
 * Fixed Floating WhatsApp Button linking directly to +91-96238 91893.
 */
export default function WhatsAppFloatingButton() {
  const [hovered, setHovered] = useState(false);
  const defaultMessage = encodeURIComponent(
    "Hello Dr. Preeti Kadu's Dental Clinic, I would like to book an appointment."
  );
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${defaultMessage}`;

  return (
    <aside className="whatsapp-floating-wrap" aria-label="WhatsApp Consultation Contact">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-floating-btn"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`Chat with Dr. Kadu's Dental Clinic on WhatsApp (${CLINIC_INFO.phonePrimary})`}
      >
        <span className="whatsapp-pulse-ring" aria-hidden="true" />
        <span className="whatsapp-pulse-ring-delay" aria-hidden="true" />

        <svg
          viewBox="0 0 32 32"
          width="30"
          height="30"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.002 0C7.164 0 0 7.163 0 16.002c0 2.825.738 5.576 2.137 7.997L.098 32l8.204-2.025a15.93 15.93 0 0 0 7.7 1.979h.007c8.834 0 15.998-7.163 15.998-16.002 0-4.275-1.665-8.294-4.688-11.317C24.294 1.666 20.276 0 16.002 0zm0 29.288h-.006a13.25 13.25 0 0 1-6.75-1.842l-.484-.287-5.02 1.238 1.258-4.89-.315-.502a13.23 13.23 0 0 1-2.028-7.003c0-7.323 5.96-13.284 13.29-13.284 3.548 0 6.883 1.382 9.39 3.89 2.508 2.508 3.888 5.845 3.888 9.395 0 7.325-5.96 13.285-13.223 13.285zm7.28-9.943c-.398-.2-2.358-1.163-2.723-1.296-.364-.132-.63-.2-.896.2-.266.398-1.03 1.296-1.262 1.562-.233.266-.465.3-.864.1-.398-.2-1.68-.62-3.2-1.976-1.183-1.054-1.982-2.356-2.214-2.754-.233-.398-.025-.613.174-.812.18-.18.398-.465.597-.698.2-.232.266-.398.398-.664.133-.266.067-.498-.033-.698-.1-.2-.896-2.16-1.228-2.957-.324-.777-.653-.67-.896-.683l-.764-.013c-.266 0-.698.1-1.063.398-.365 1.395 1.395 3.397 1.395 3.984 0 2.126 1.545 4.18 3.655 5.093 2.109.914 2.109.61 2.49.577.382-.033 1.228-.5 1.4-1.02.172-.52.172-.966.12-1.063-.05-.1-.315-.166-.713-.365z" />
        </svg>

        <span
          className={`whatsapp-tooltip ${hovered ? 'is-visible' : ''}`}
          role="tooltip"
        >
          Chat with Dr. Kadu&apos;s Clinic
        </span>
      </a>
    </aside>
  );
}
