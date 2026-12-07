import React, { useState, useEffect, useRef } from 'react';
import { Download, Check } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

export function getWeddingCalendarUrl() {
  const title = encodeURIComponent(`Wedding: ${weddingConfig.groom.fullName} & ${weddingConfig.bride.fullName}`);
  const details = encodeURIComponent(
    `Join us in celebrating the Keralam traditional wedding of ${weddingConfig.groom.fullName} & ${weddingConfig.bride.fullName}!\n\nMuhurtham: ${weddingConfig.muhurthamTime}\nVenue: ${weddingConfig.venue.name}, ${weddingConfig.venue.city}\nGoogle Maps: ${weddingConfig.venue.googleMapsUrl}`
  );
  const location = encodeURIComponent(`${weddingConfig.venue.name}, ${weddingConfig.venue.address}`);
  const dates = '20270103T053000Z/20270103T061600Z';
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

function FlipUnit({ value, label }) {
  const formatted = String(value).padStart(2, '0');
  const prevRef = useRef(formatted);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (prevRef.current !== formatted) {
      prevRef.current = formatted;
      setFlipping(true);
      const timer = setTimeout(() => setFlipping(false), 450);
      return () => clearTimeout(timer);
    }
  }, [formatted]);

  return (
    <div className={`countdown-box ${flipping ? 'is-flipping' : ''}`}>
      <div className="countdown-flip-stage">
        <span key={formatted} className={`countdown-num ${flipping ? 'flip-animate' : ''}`}>
          {formatted}
        </span>
      </div>
      <span className="countdown-label">{label}</span>
    </div>
  );
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [calendarDownloaded, setCalendarDownloaded] = useState(false);

  useEffect(() => {
    const target = new Date(weddingConfig.weddingDate).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Download .ics file
  const downloadIcsFile = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ManeshAndPooja//WeddingInvitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:manesh-pooja-wedding-2027@celebration',
      'SUMMARY:Wedding of ' + weddingConfig.groom.fullName + ' & ' + weddingConfig.bride.fullName,
      'DESCRIPTION:Muhurtham: ' + weddingConfig.muhurthamTime + ' at ' + weddingConfig.venue.name + ', ' + weddingConfig.venue.city,
      'LOCATION:' + weddingConfig.venue.name + ', ' + weddingConfig.venue.address,
      'DTSTART:20270103T053000Z',
      'DTEND:20270103T061600Z',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'wedding-manesh-and-pooja.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setCalendarDownloaded(true);
    setTimeout(() => setCalendarDownloaded(false), 3000);
  };

  return (
    <div className="countdown-wrapper" style={{ width: '100%', maxWidth: '440px' }}>
      <div className="countdown-container" role="timer" aria-label="Countdown to wedding date">
        <FlipUnit value={timeLeft.days} label="Days" />
        <FlipUnit value={timeLeft.hours} label="Hours" />
        <FlipUnit value={timeLeft.minutes} label="Mins" />
        <FlipUnit value={timeLeft.seconds} label="Secs" />
      </div>

      <div className="countdown-calendar-action">
        <button
          onClick={downloadIcsFile}
          className="ics-subtle-btn"
          type="button"
        >
          {calendarDownloaded ? <Check size={14} /> : <Download size={14} />}
          {calendarDownloaded ? 'Calendar saved (.ics)' : 'Add .ics calendar file'}
        </button>
      </div>
    </div>
  );
}
