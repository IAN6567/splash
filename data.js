// Data module: services, events, reviews
const services = [
    {
      id: 'pa-rental',
      title: 'PA System Rental',
      desc: 'Full-range PA systems for gigs, concerts, and corporate events. Options for small to large venues.',
    },
    {
      id: 'live-sound',
      title: 'Live Sound Engineering',
      desc: 'Experienced FOH and monitor engineers to keep your performance sounding its best.',
    },
    {
      id: 'lighting',
      title: 'Lighting & Visuals',
      desc: 'Dynamic lighting rigs, LED walls, and visual programmers to elevate stage presence.',
    },
    {
      id: 'installation',
      title: 'Installations & AV',
      desc: 'Permanent or temporary installations for venues, houses of worship, and corporate spaces.',
    },
    {
      id: 'dj-services',
      title: 'DJ & MC Services',
      desc: 'Professional DJs and MCs for weddings, parties, and launch events.',
    },
    {
      id: 'consulting',
      title: 'Event Production & Consulting',
      desc: 'End-to-end event planning and technical direction for seamless productions.',
    },
  ];

  const events = [
    {
      id: 'e1',
      title: 'Summer Beats Festival',
      date: '2025-07-12',
      location: 'Riverside Park',
      status: 'past',
      thumb: 'SB',
    },
    {
      id: 'e2',
      title: 'Corporate Gala — Zenith',
      date: '2025-10-21',
      location: 'Zenith Hall',
      status: 'upcoming',
      thumb: 'CG',
    },
    {
      id: 'e3',
      title: 'Wedding — A & M',
      date: '2024-09-03',
      location: 'Seaview Estate',
      status: 'past',
      thumb: 'W',
    },
    {
      id: 'e4',
      title: 'Campus Concert',
      date: '2025-05-18',
      location: 'Greenfield Arena',
      status: 'past',
      thumb: 'CC',
    },
  ];

  const reviews = [
    {
      id: 'r1',
      name: 'Olivia R.',
      rating: 5,
      role: 'Event Organizer',
      text: 'PulseSound delivered flawless audio and lighting. The crew were professional and went above and beyond.',
    },
    {
      id: 'r2',
      name: 'Marcus L.',
      rating: 5,
      role: 'Groom',
      text: 'Perfect wedding sound — our guests were blown away. Highly recommend for special events.',
    },
    {
      id: 'r3',
      name: 'Nina K.',
      rating: 4,
      role: 'Production Manager',
      text: 'Great communication and on-site adjustments. Very responsive team during setup.',
    },
  ];

  // Expose to global scope for main.js module to import (simple loader)
  window.__PS_DATA__ = { services, events, reviews };
