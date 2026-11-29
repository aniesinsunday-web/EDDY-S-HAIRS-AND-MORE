import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, Sparkles, CheckCircle2, MessageCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { SALON_INFO, SERVICES } from '../data/salonData';

export default function Booking({ preselectedService }) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    service: 'Hair Styling & Care',
    appointmentDate: todayStr,
    appointmentTime: '10:00 AM',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Update form service when user selects a service from other sections
  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const timeSlots = [
    '08:30 AM',
    '10:00 AM',
    '11:30 AM',
    '01:00 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM',
    '07:00 PM'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.appointmentDate) {
      setErrorMessage('Please fill in your name, phone number, and appointment date.');
      return;
    }

    const dayOfWeek = new Date(formData.appointmentDate).getDay();
    if (dayOfWeek === 0) {
      setErrorMessage('We are closed on Sundays. Please select a working day (Monday – Saturday).');
      return;
    }

    const randomRef = 'EDDY-' + Math.floor(1000 + Math.random() * 9000);
    setBookingRef(randomRef);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      fullName: '',
      phone: '',
      service: 'Hair Styling & Care',
      appointmentDate: todayStr,
      appointmentTime: '10:00 AM',
      notes: '',
    });
  };

  // WhatsApp click-to-chat message
  const whatsappMessage = encodeURIComponent(
    `Hello Eddy's Hairs & More! I would like to confirm my appointment request.\n\n` +
    `• Booking Ref: ${bookingRef}\n` +
    `• Name: ${formData.fullName}\n` +
    `• Phone: ${formData.phone}\n` +
    `• Service: ${formData.service}\n` +
    `• Date: ${formData.appointmentDate}\n` +
    `• Time: ${formData.appointmentTime}\n` +
    (formData.notes ? `• Notes: ${formData.notes}\n` : '') +
    `\nThank you!`
  );

  return (
    <section id="booking" className="booking-section">
      <div className="container">
        
        {/* Section Header with Decorative Flourish */}
        <div className="section-title-wrap text-center">
          <h2 className="reference-section-title">
            <span className="flourish">༺</span> Book an Appointment <span className="flourish">༻</span>
          </h2>
          <p className="reference-section-subtitle">
            Reserve your chair with our expert stylists. Select your preferred service, date, and time.
          </p>
        </div>

        <div className="booking-layout-grid">
          
          {/* Main Booking Form or Confirmation Card */}
          <div className="booking-form-card">
            {isSubmitted ? (
              <div className="booking-confirmation-state">
                <div className="success-icon-wrap">
                  <CheckCircle2 size={50} className="text-success" />
                </div>
                
                <h3 className="confirmation-title">Appointment Request Received!</h3>
                <p className="confirmation-subtitle">
                  Thank you, <strong>{formData.fullName}</strong>. We've reserved your slot in our schedule.
                </p>

                <div className="booking-receipt-box">
                  <div className="receipt-header">
                    <span>Confirmation Code</span>
                    <strong className="receipt-ref">{bookingRef}</strong>
                  </div>
                  
                  <div className="receipt-details">
                    <div className="receipt-row">
                      <span className="receipt-label">Service:</span>
                      <span className="receipt-val">{formData.service}</span>
                    </div>
                    <div className="receipt-row">
                      <span className="receipt-label">Date & Time:</span>
                      <span className="receipt-val">{formData.appointmentDate} at {formData.appointmentTime}</span>
                    </div>
                    <div className="receipt-row">
                      <span className="receipt-label">Phone:</span>
                      <span className="receipt-val">{formData.phone}</span>
                    </div>
                    {formData.notes && (
                      <div className="receipt-row">
                        <span className="receipt-label">Notes:</span>
                        <span className="receipt-val">{formData.notes}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="confirmation-actions">
                  <a
                    href={`https://wa.me/${SALON_INFO.whatsapp}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-block"
                  >
                    <MessageCircle size={18} />
                    <span>Send Confirmation via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    className="btn btn-outline btn-block"
                    onClick={handleReset}
                  >
                    <RefreshCw size={16} />
                    <span>Book Another Appointment</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="booking-form">
                
                {errorMessage && (
                  <div className="form-alert-error">
                    <AlertCircle size={18} />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Name & Phone */}
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="fullName" className="form-label">
                      <User size={15} className="label-icon" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Amina Bello"
                      required
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      <Phone size={15} className="label-icon" />
                      <span>Phone Number *</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +234 801 234 5678"
                      required
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Preferred Service */}
                <div className="form-group">
                  <label htmlFor="service" className="form-label">
                    <Sparkles size={15} className="label-icon" />
                    <span>Preferred Service *</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="form-select"
                  >
                    {SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.name}>
                        {srv.name} — {srv.price}
                      </option>
                    ))}
                    <option value="Silk Press & Scalp Steam Therapy">
                      Silk Press & Scalp Steam Therapy — ₦18,000
                    </option>
                    <option value="HD Lace Install & Glamour Makeup">
                      HD Lace Install & Glamour Makeup — ₦50,000
                    </option>
                  </select>
                </div>

                {/* Date & Time Slot */}
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="appointmentDate" className="form-label">
                      <Calendar size={15} className="label-icon" />
                      <span>Appointment Date *</span>
                    </label>
                    <input
                      type="date"
                      id="appointmentDate"
                      name="appointmentDate"
                      min={todayStr}
                      value={formData.appointmentDate}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="appointmentTime" className="form-label">
                      <Clock size={15} className="label-icon" />
                      <span>Preferred Time Slot *</span>
                    </label>
                    <select
                      id="appointmentTime"
                      name="appointmentTime"
                      value={formData.appointmentTime}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="form-group">
                  <label htmlFor="notes" className="form-label">
                    <span>Special Notes / Hair Specifications (Optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="e.g. Bringing my own HD frontal wig, hair length preferences, inspiration..."
                    className="form-textarea"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn btn-primary btn-block btn-lg">
                  <Calendar size={18} />
                  <span>Confirm Appointment Request</span>
                </button>

                <p className="form-footer-note">
                  🔒 We respect your privacy. No deposit required to reserve.
                </p>
              </form>
            )}
          </div>

          {/* Side Info & Hours Card */}
          <div className="booking-info-sidebar">
            <div className="info-card">
              <h4 className="info-card-title">Salon Hours</h4>
              <ul className="info-hours-list">
                <li className="hours-row highlight">
                  <span className="days">Monday – Saturday</span>
                  <span className="time">8:00 AM – 8:00 PM</span>
                </li>
                <li className="hours-row">
                  <span className="days">Sunday</span>
                  <span className="time">Closed</span>
                </li>
              </ul>
            </div>

            <div className="info-card">
              <h4 className="info-card-title">Appointment Policy</h4>
              <ul className="info-policy-list">
                <li>✨ Please arrive 10 minutes prior to your scheduled time.</li>
                <li>✨ Complimentary wash & steam treatment included with all wig installs.</li>
                <li>✨ We allow a 15-minute grace period. Call ahead if running behind!</li>
              </ul>
            </div>

            <div className="info-card contact-mini-card">
              <h4 className="info-card-title">Direct Inquiries</h4>
              <p className="contact-phone-text">
                Prefer to book over the phone or have urgent questions?
              </p>
              <a href={`tel:${SALON_INFO.phone}`} className="phone-badge-link">
                <Phone size={16} />
                <span>{SALON_INFO.phone}</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
