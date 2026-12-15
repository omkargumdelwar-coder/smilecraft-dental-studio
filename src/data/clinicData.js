import heroClinicImg from '../../assets/images/hero-clinic.jpg';
import heroClinicMobileImg from '../../assets/images/hero-clinic-mobile.jpg';
import aboutLoungeImg from '../../assets/images/about-lounge.jpg';
import experienceSmileImg from '../../assets/images/experience-smile.jpg';
import experienceConsultationImg from '../../assets/images/experience-consultation.jpg';
import galleryPrecisionImg from '../../assets/images/gallery-precision.jpg';
import galleryHospitalityImg from '../../assets/images/gallery-hospitality.jpg';
import doctorGeneralImg from '../../assets/images/doctor-general.jpg';
import doctorOrthodontistImg from '../../assets/images/doctor-orthodontist.jpg';
import doctorSurgeonImg from '../../assets/images/doctor-surgeon.jpg';

export const CLINIC_CONFIG = {
  brandName: 'Ainchwar',
  brandSub: 'Dental Clinic',
  tagline:
    'Thoughtful cosmetic and restorative dental care crafted for healthy, enduringly confident smiles.',
  whatsappNumber: '918767031359',
  phoneDisplay: '+91 8767031359',
  phoneHref: 'tel:+918767031359',
  email: 'concierge@ainchwardentalclinic.in',
  addressShort: 'Suite 204, Heritage Palm Avenue · Civil Lines, Nagpur',
  addressFull: 'Suite 204, Heritage Palm Avenue, Civil Lines, Nagpur, Maharashtra 440001',
  hoursSummary: 'Mon – Sat · 10:00 AM – 8:00 PM',
  hoursDetailed: [
    { day: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
    { day: 'Sunday', time: 'Closed (Emergency Care by Arrangement)' }
  ],
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Civil+Lines,+Nagpur,+Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Civil+Lines,+Nagpur,+Maharashtra',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/'
  }
};

export const IMAGES = {
  heroClinic: heroClinicImg,
  heroClinicMobile: heroClinicMobileImg,
  aboutLounge: aboutLoungeImg,
  experienceSmile: experienceSmileImg,
  experienceConsultation: experienceConsultationImg,
  galleryPrecision: galleryPrecisionImg,
  galleryHospitality: galleryHospitalityImg,
  doctorGeneral: doctorGeneralImg,
  doctorOrthodontist: doctorOrthodontistImg,
  doctorSurgeon: doctorSurgeonImg
};

export function buildWhatsAppUrl(messageText) {
  return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
}

export const HERO_TRUST_PILLARS = [
  {
    index: '01',
    title: 'Modern Dental Technology',
    description: 'Precision digital diagnostics & calm low-noise instrumentation'
  },
  {
    index: '02',
    title: 'Personal Patient Care',
    description: 'Unhurried 60-minute consultations & transparent planning'
  },
  {
    index: '03',
    title: 'Comfort-Focused Suites',
    description: 'Serene travertine sanctuaries crafted for effortless ease'
  }
];

export const ABOUT_PILLARS = [
  {
    title: 'Patient-Focused Approach',
    description: 'Tailored appointments paced calmly around your comfort and schedule.'
  },
  {
    title: 'Modern Clinical Environment',
    description: 'Thoughtfully outfitted suites prioritizing hospital-grade sterilization and calm.'
  },
  {
    title: 'Personalized Consultations',
    description: 'Individual smile evaluations proportioned to your natural facial harmony.'
  },
  {
    title: 'Clear Treatment Communication',
    description: 'Honest explanations of clinical options, timelines, and transparent investment.'
  }
];

export const SERVICES = [
  {
    id: '01',
    slug: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    category: 'Aesthetic',
    iconName: 'Sparkles',
    shortDescription:
      'Subtle, harmonious enhancements crafted to refine tooth contour, symmetry, and natural enamel luminance while preserving healthy structure.',
    heroTagline: 'Minimally invasive porcelain veneers, edge bonding & micro-aesthetic harmony.',
    duration: '60 – 90 Minutes',
    visits: '1 – 2 Visits',
    comfortLevel: 'Minimal to Zero Discomfort',
    longevity: '8 – 15 Years',
    overview:
      'Our cosmetic philosophy avoids artificial opacity or over-prepared enamel. Every porcelain veneer, micro-composite contour, and incisal edge refinement is layered to mirror translucent natural tooth structure under daylight.',
    protocol: [
      {
        step: 'Digital Facial Mapping',
        detail:
          'High-resolution studio photography and 3D intraoral scanning capture lip dynamics, smile arc, and natural shade gradients.'
      },
      {
        step: 'Trial Smile Preview',
        detail:
          'Test-drive custom sculpted proportions directly over your teeth before any permanent enamel preparation is performed.'
      },
      {
        step: 'Master Ceramist Finishing',
        detail:
          'Hand-layered porcelain or nano-hybrid composite bonded under isolation for seamless marginal health and lifelike luster.'
      }
    ],
    candidacy: [
      'Chipped, worn, or uneven front tooth edges',
      'Small gaps (diastema) or subtle rotational asymmetry',
      'Deep intrinsic enamel discoloration unresponsive to whitening',
      'Patients seeking refined aesthetics while preserving natural tooth volume'
    ],
    faqs: [
      {
        q: 'Will cosmetic veneers look overly white or unnatural?',
        a: 'No. We evaluate custom shade tabs under natural daylight and specify subtle surface micro-texture and incisal translucency so your smile looks effortlessly authentic.'
      },
      {
        q: 'Does porcelain veneer placement require shaving down healthy teeth?',
        a: 'We prioritize ultra-conservative and no-prep protocols wherever anatomy allows, keeping enamel strength intact.'
      }
    ]
  },
  {
    id: '02',
    slug: 'smile-makeovers',
    title: 'Smile Makeovers',
    category: 'Aesthetic',
    iconName: 'Sun',
    shortDescription:
      'Comprehensive multi-step planning uniting aesthetics, proportion, and bite balance for refined transformations tailored to your features.',
    heroTagline: 'Full-arch architectural smile design uniting gum symmetry, proportion & function.',
    duration: 'Tailored Plan',
    visits: '2 – 4 Visits',
    comfortLevel: 'Calm Staged Sessions',
    longevity: '10 – 15+ Years',
    overview:
      'A true smile makeover balances more than individual teeth — it harmonizes gingival curves, bite stability, and facial balance. Our specialists collaborate across cosmetic, orthodontic, and restorative disciplines under one roof.',
    protocol: [
      {
        step: 'Comprehensive Aesthetic Diagnostic',
        detail:
          '3D scans, bite analysis, and photographic proportions establish an exact digital blueprint tailored to your face.'
      },
      {
        step: 'Multi-Disciplinary Sequencing',
        detail:
          'If subtle alignment, gum contouring, or brightening is needed before restorations, we sequence each phase gently.'
      },
      {
        step: 'Bespoke Restorative Integration',
        detail:
          'Final ceramics and protective nightguard calibration lock in balanced occlusion and long-term comfort.'
      }
    ],
    candidacy: [
      'Combined wear, spacing, old mismatched crowns, and uneven gum lines',
      'Milestone events, weddings, or executive transformations',
      'Desire for a unified treatment timeline guided by one clinical lead'
    ],
    faqs: [
      {
        q: 'Can I preview my new smile before starting treatment?',
        a: 'Yes. Digital Smile Design simulations and temporary mock-ups let you see and feel your prospective proportions prior to final fabrication.'
      },
      {
        q: 'How long does a full smile makeover usually take?',
        a: 'Restorative-only makeovers typically conclude in 2 to 3 weeks; cases incorporating brief clear aligner movement take 3 to 6 months.'
      }
    ]
  },
  {
    id: '03',
    slug: 'dental-implants',
    title: 'Dental Implants',
    category: 'Restorative',
    iconName: 'ShieldCheck',
    shortDescription:
      'Individualized implant consultations designed to restore natural bite strength, facial support, and seamless aesthetics with enduring care.',
    heroTagline: '3D CBCT-guided surgical precision for lifelike single or multi-tooth replacement.',
    duration: 'Staged Protocol',
    visits: '2 – 3 Key Phases',
    comfortLevel: 'Local Anesthesia & Gentle Protocol',
    longevity: '20+ Years with Routine Hygiene',
    overview:
      'Missing teeth gradually affect jawbone density and neighboring alignment. Using 3D CBCT digital planning and surgical guides, we place biocompatible titanium and zirconia implants with minimal soft-tissue trauma and serene recovery.',
    protocol: [
      {
        step: '3D Bone & Nerve Mapping',
        detail:
          'High-precision imaging assesses bone density and exact angulation before the appointment begins.'
      },
      {
        step: 'Guided Keyhole Placement',
        detail:
          'Computer-fabricated surgical stents allow accurate, minimally invasive placement in a calm, sterile suite.'
      },
      {
        step: 'Custom Emergence Crown',
        detail:
          'Once integrated, a shade-matched ceramic crown emerges naturally from the gum line for invisible restoration.'
      }
    ],
    candidacy: [
      'Single missing tooth or failing root without disturbing adjacent healthy teeth',
      'Multiple missing teeth needing stable, fixed bridge support',
      'Loose removable dentures ready for secure fixed stability'
    ],
    faqs: [
      {
        q: 'Is implant placement painful?',
        a: 'The procedure is performed under gentle local anesthesia with computer-guided precision; most patients compare recovery to a routine simple extraction.'
      },
      {
        q: 'Will I leave the clinic with a gap during healing?',
        a: 'For visible smile-zone implants, we craft discreet provisional restorations so you maintain confidence throughout osseointegration.'
      }
    ]
  },
  {
    id: '04',
    slug: 'invisalign',
    title: 'Invisalign',
    category: 'Alignment',
    iconName: 'Smile',
    shortDescription:
      'Discreet, removable clear aligner planning engineered for smooth orthodontic movement, predictable alignment, and everyday comfort.',
    heroTagline: 'Digital ClinCheck orthodontic staging for invisible, bracket-free alignment.',
    duration: '6 – 14 Months',
    visits: 'Checks Every 6 – 8 Weeks',
    comfortLevel: 'Gentle Smooth Trays',
    longevity: 'Lifelong with Night Retainers',
    overview:
      'Clear aligners allow adults and professionals to align crowding, spacing, and bite discrepancies without metal brackets or dietary restrictions. Every micro-movement is mapped digitally before your first tray is worn.',
    protocol: [
      {
        step: 'Impression-Free 3D Scan',
        detail:
          'Rapid optical scanning eliminates messy putty molds and generates an instant orthodontic simulation.'
      },
      {
        step: 'Custom Staged Aligners',
        detail:
          'Wear sequential medical-grade SmartTrack trays 20–22 hours daily, switching smoothly at home every 7–10 days.'
      },
      {
        step: 'Retention & Enamel Polish',
        detail:
          'Final contouring, brightening touch-ups, and sleek custom retainers preserve your aligned arch.'
      }
    ],
    candidacy: [
      'Crowded lower incisors, spacing, or orthodontic relapse from teen braces',
      'Overbite, crossbite, or open bite concerns affecting wear',
      'Professionals wanting virtually invisible, removable convenience'
    ],
    faqs: [
      {
        q: 'How often do I need to visit the studio?',
        a: 'Typically once every 6 to 8 weeks for brief progress checks, making it seamless for busy schedules or traveling patients.'
      },
      {
        q: 'Do clear aligners affect speech?',
        a: 'Most patients adapt within 48 hours, with trays remaining ultra-thin and barely noticeable in conversation.'
      }
    ]
  },
  {
    id: '05',
    slug: 'teeth-whitening',
    title: 'Teeth Whitening',
    category: 'Aesthetic',
    iconName: 'Gem',
    shortDescription:
      'Gentle, clinician-guided brightening assessments tailored to elevate enamel clarity while respecting tooth sensitivity and natural warmth.',
    heroTagline: 'Desensitizing clinical brightening calibrated to elevate natural shade cleanly.',
    duration: '60 Minutes',
    visits: 'Single Studio Visit',
    comfortLevel: 'Sensitivity-Buffered Formula',
    longevity: '12 – 24 Months',
    overview:
      'Over-the-counter strips often dehydrate enamel and irritate gums unevenly. Our studio whitening pairs protective gingival barriers with pH-balanced, desensitizing mineral gels to lift coffee, tea, and age-related staining comfortably.',
    protocol: [
      {
        step: 'Enamel & Shade Baseline',
        detail:
          'Gentle ultrasonic polish removes surface plaque while digital shade guides record your starting baseline.'
      },
      {
        step: 'Buffered Brightening Cycles',
        detail:
          'Two to three calm 15-minute applications lift deep organic chromogens while protecting gum tissue.'
      },
      {
        step: 'Hydroxyapatite Remineralization',
        detail:
          'A soothing mineral serum seals enamel tubules afterward to minimize post-visit zingers.'
      }
    ],
    candidacy: [
      'Coffee, tea, spice, or age-related enamel yellowing',
      'Upcoming weddings, portraits, or public appearances',
      'Pre-restorative brightening prior to bonding or veneer shade matching'
    ],
    faqs: [
      {
        q: 'Will my teeth feel sensitive afterward?',
        a: 'Our desensitizing hydroxyapatite protocol keeps post-treatment sensitivity minimal and transient, even for sensitive teeth.'
      },
      {
        q: 'Does whitening brighten existing crowns or fillings?',
        a: 'Whitening lifts natural enamel only. We carefully advise you on existing visible restorations during your baseline exam.'
      }
    ]
  },
  {
    id: '06',
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    category: 'Restorative',
    iconName: 'HeartHandshake',
    shortDescription:
      'Calm, restorative assessment and precise endodontic planning focused on relieving discomfort and preserving your natural tooth integrity.',
    heroTagline: 'Micro-endodontic care designed to relieve pain quietly and save natural teeth.',
    duration: '60 – 75 Minutes',
    visits: '1 – 2 Calm Visits',
    comfortLevel: 'Deep Profound Anesthesia',
    longevity: 'Lifelong with Protective Crown',
    overview:
      'Modern root canal therapy feels vastly different from outdated reputations. Performed under magnification with rotary nickel-titanium instruments and soothing anesthetic buffering, our goal is immediate relief and long-term structural preservation.',
    protocol: [
      {
        step: 'Digital Diagnosis & Comfort Prep',
        detail:
          'Targeted radiography pinpoints root anatomy while topical numbing ensures painless anesthetic delivery.'
      },
      {
        step: 'Ultrasonic Canal Disinfection',
        detail:
          'Microscopic illumination cleans intricate root canals thoroughly and seals them with biocompatible obturation.'
      },
      {
        step: 'Ceramic Cusp Protection',
        detail:
          'A precision-milled ceramic onlay or crown shields the treated tooth against everyday chewing forces.'
      }
    ],
    candidacy: [
      'Lingering thermal sensitivity to hot or cold beverages',
      'Spontaneous toothache or tenderness when biting',
      'Deep decay or cracked restorations approaching the dental pulp'
    ],
    faqs: [
      {
        q: 'Can a root canal be completed in a single appointment?',
        a: 'In most uncomplicated cases, yes — completed calmly in one 60–75 minute visit with digital precision.'
      },
      {
        q: 'Why is a crown recommended afterward?',
        a: 'Back molars experience heavy biting forces; a precision ceramic crown prevents vertical fractures over decades of use.'
      }
    ]
  }
];

export const DOCTORS = [
  {
    id: 'dr-arjun-deshmukh',
    name: 'Dr. Arjun Deshmukh',
    role: 'General & Cosmetic Dentist',
    specialty: 'Comprehensive & Cosmetic Dentistry',
    credentials: 'MDS (Prosthodontics & Aesthetic Dentistry) · Reg. A-14892',
    experience: '12+ Years Clinical Artistry',
    languages: 'English · Hindi · Marathi',
    availability: 'Mon – Sat · 10:30 AM – 7:00 PM',
    image: IMAGES.doctorGeneral,
    alt: 'Portrait of Dr. Arjun Deshmukh, Lead Cosmetic & General Dentist at Ainchwar Dental Clinic',
    defaultService: 'Cosmetic Dentistry',
    philosophy:
      'True luxury in aesthetic dentistry lies in restraint — enhancing natural tooth proportions so subtly that others notice your confidence rather than dental work.',
    highlights: [
      'Fellowship in Digital Smile Design & Minimal-Prep Porcelain Ceramics',
      'Specializes in worn dentition rehabilitation & biomimetic composite artistry',
      'Known for unhurried diagnostic conversations and anxiety-conscious pacing'
    ]
  },
  {
    id: 'dr-ananya-kulkarni',
    name: 'Dr. Ananya Kulkarni',
    role: 'Orthodontist',
    specialty: 'Invisalign & Bite Alignment',
    credentials: 'MDS (Orthodontics & Dentofacial Orthopedics) · Reg. A-16304',
    experience: '10+ Years Clear Aligner Artistry',
    languages: 'English · Hindi · Marathi',
    availability: 'Mon – Sat · 11:00 AM – 7:30 PM',
    image: IMAGES.doctorOrthodontist,
    alt: 'Portrait of Dr. Ananya Kulkarni, Senior Orthodontist at Ainchwar Dental Clinic',
    defaultService: 'Invisalign',
    philosophy:
      'Harmonious alignment does far more than straighten teeth — it supports balanced jaw joints, graceful facial profiles, and healthy gums for life.',
    highlights: [
      'Certified Invisalign Diamond Provider for adult & teen clear aligner therapy',
      'Focuses on non-extraction arch expansion and multidisciplinary pre-veneer alignment',
      '3D ClinCheck digital previews customized for every orthodontic consultation'
    ]
  },
  {
    id: 'dr-vikramaditya-rao',
    name: 'Dr. Vikramaditya Rao',
    role: 'Dental Surgeon',
    specialty: 'Dental Implants & Endodontic Care',
    credentials: 'MDS (Oral Implantology & Micro-Endodontics) · Reg. A-12917',
    experience: '14+ Years Surgical & Endodontic Precision',
    languages: 'English · Hindi · Telugu',
    availability: 'Tue – Sat · 10:00 AM – 6:30 PM',
    image: IMAGES.doctorSurgeon,
    alt: 'Portrait of Dr. Vikramaditya Rao, Implantologist & Dental Surgeon at Ainchwar Dental Clinic',
    defaultService: 'Dental Implants',
    philosophy:
      'Gentle microsurgical discipline transforms feared procedures into quiet, predictable moments of healing and lasting structural strength.',
    highlights: [
      'Advanced training in 3D CBCT computer-guided implant placement',
      'Single-sitting magnification-assisted rotary endodontics & pain-free anesthesia',
      'Dedicated to preserving natural tooth structure wherever biologically sound'
    ]
  }
];

export const EXPERIENCE_STEPS = [
  {
    roman: 'I',
    title: 'Serene Arrival',
    description:
      'Step into warm travertine lounges, botanical greens, and soft architectural lighting curated to soothe from the moment you arrive.'
  },
  {
    roman: 'II',
    title: 'Transparent Consultation',
    description:
      'Review high-resolution scans and treatment options unhurriedly in a private suite, with every question clearly answered.'
  },
  {
    roman: 'III',
    title: 'Measured Clinical Precision',
    description:
      'Gentle, attentive procedures delivered in peaceful, acoustic-buffered suites tailored around your personal comfort.'
  },
  {
    roman: 'IV',
    title: 'Dedicated Continuity',
    description:
      'Clear post-visit recovery guidance and direct WhatsApp concierge follow-up whenever you need clinical reassurance.'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'suite-01',
    src: IMAGES.heroClinic,
    alt: 'Sunlit primary treatment suite with cream chair and forest green millwork',
    caption: 'Suite 01 — Primary Treatment Sanctuary',
    category: 'Treatment Suites',
    wide: true
  },
  {
    id: 'shade-craft',
    src: IMAGES.galleryPrecision,
    alt: 'Bespoke cosmetic dentistry instruments and porcelain shade guide on travertine tray',
    caption: 'Shade Craft & Clinical Precision',
    category: 'Clinical Craft',
    wide: false
  },
  {
    id: 'hospitality-corner',
    src: IMAGES.galleryHospitality,
    alt: 'Boutique clinic hospitality corner with travertine sink and fluted green cabinetry',
    caption: 'Patient Refreshment Corner',
    category: 'Hospitality',
    wide: false
  },
  {
    id: 'private-consultation',
    src: IMAGES.experienceConsultation,
    alt: 'Private consultation room with travertine table and olive green velvet armchairs',
    caption: 'Private Consultation Room',
    category: 'Consultation',
    wide: false
  },
  {
    id: 'reception-lounge',
    src: IMAGES.aboutLounge,
    alt: 'Ainchwar Dental Clinic private reception lounge with warm ivory plaster and green marble desk',
    caption: 'The Arrival & Concierge Lounge',
    category: 'Hospitality',
    wide: false
  }
];

export const TESTIMONIALS = [
  {
    id: 'review-1',
    quote:
      'From the quiet travertine lounge to how calmly Dr. Deshmukh walked through my digital scans, it felt more like a private wellness sanctuary than a dental clinic.',
    author: 'Rhea Sabharwal',
    treatment: 'Cosmetic Dentistry',
    location: 'Civil Lines, Nagpur'
  },
  {
    id: 'review-2',
    quote:
      'My Invisalign progress was effortless. Scheduling through the WhatsApp concierge made work travel easy, and Dr. Kulkarni refined every detail before my wedding.',
    author: 'Siddharth Deshpande',
    treatment: 'Invisalign Alignment',
    location: 'Dharampeth, Nagpur'
  },
  {
    id: 'review-3',
    quote:
      'I used to dread root canal appointments. Here, everything was explained upfront with zero rush and gentle care — I felt completely comfortable from start to finish.',
    author: 'Kavita Patwardhan',
    treatment: 'Root Canal & Crown',
    location: 'Ramdaspeth, Nagpur'
  },
  {
    id: 'review-4',
    quote:
      'The transparent treatment breakdown and guided implant workflow gave me total peace of mind. Truly international clinical standards right here in Nagpur.',
    author: 'Mahesh Bhansali',
    treatment: 'Dental Implants',
    location: 'Bajaj Nagar, Nagpur'
  }
];

export const STUDIO_STANDARDS = [
  {
    metric: '60 Min',
    label: 'Unhurried First Visit',
    detail: 'Dedicated diagnostic time with zero double-booking or rushed waiting rooms.'
  },
  {
    metric: 'Class-B',
    label: 'Autoclave Sterilization',
    detail: 'Sealed, individually barcoded surgical cassettes exceeding international hygiene protocols.'
  },
  {
    metric: '3D Optical',
    label: 'Impression-Free Scans',
    detail: 'Digital intraoral scanning for veneers, crowns, and clear aligners without putty trays.'
  },
  {
    metric: '100%',
    label: 'Fee Transparency',
    detail: 'Written multi-option care plans shared openly before any clinical procedure begins.'
  }
];

export const TECHNOLOGY_ITEMS = [
  {
    title: '3D Intraoral Optical Scanner',
    subtitle: 'Digital Precision Without Traditional Putty',
    description:
      'Captures thousands of optical frames per second to render micron-accurate 3D models for Invisalign, veneers, and crowns in complete comfort.'
  },
  {
    title: 'Low-Dose CBCT Imaging',
    subtitle: 'Architectural Bone & Root Diagnostics',
    description:
      'Delivers crystal-clear three-dimensional visualization for guided implant placement and intricate micro-endodontics with minimal radiation exposure.'
  },
  {
    title: 'Natural Daylight Shade Lab',
    subtitle: 'Artisanal Porcelain Calibration',
    description:
      'Color-corrected daylight illumination and custom ceramic shade tabs ensure every restoration reflects authentic enamel depth and warmth.'
  },
  {
    title: 'Acoustic & Sensory Suites',
    subtitle: 'Designed to Lower Clinical Cortisol',
    description:
      'Ergonomic memory-foam chairs, quiet electric handpieces, warm herbal tea service, and curated ambient soundscapes turn visits restorative.'
  }
];

export const STUDIO_FAQS = [
  {
    q: 'What happens during my first consultation at Ainchwar Dental Clinic?',
    a: 'Your 60-minute private visit begins in our hospitality lounge before moving to a private consultation suite. We discuss your smile goals, capture gentle digital photographs or scans if needed, and review clear visual options and fees before you decide on any next steps.'
  },
  {
    q: 'Do you provide written treatment estimates upfront?',
    a: 'Yes. Every patient receives a clear written care plan outlining clinical alternatives, visit timelines, and exact fees before any treatment is scheduled — with zero hidden charges.'
  },
  {
    q: 'How do you care for patients with dental anxiety?',
    a: 'Every suite is acoustically buffered with electric, whisper-quiet instruments, topical numbing gels prior to anesthesia, unhurried pacing, and signal-to-pause comfort control throughout your appointment.'
  },
  {
    q: 'How does WhatsApp Concierge booking work?',
    a: 'Submitting the reservation form formats your name, preferred date, treatment interest, and notes into a structured WhatsApp request sent directly to our studio desk. Our coordinator confirms your exact slot promptly.'
  },
  {
    q: 'Are weekend or evening appointments available?',
    a: 'Yes. Our studio is open Monday through Saturday from 10:00 AM to 8:00 PM, accommodating early morning and evening executive schedules.'
  },
  {
    q: 'Can out-of-town or visiting NRI patients complete treatment smoothly?',
    a: 'Absolutely. We pre-plan digital diagnostics and reserve consolidated suite blocks so smile makeovers, whitening, or implant stages align cleanly with your travel dates.'
  }
];

export const SMILE_FINDER_GOALS = [
  {
    id: 'brighten',
    label: 'Brighter, Fresher Enamel',
    sublabel: 'Lift coffee, tea, or age staining gently',
    recommendedSlug: 'teeth-whitening',
    recommendedDoctorId: 'dr-arjun-deshmukh',
    rationale:
      'In-studio desensitizing whitening safely elevates your natural shade in one calm 60-minute session.'
  },
  {
    id: 'align',
    label: 'Subtle Tooth Alignment',
    sublabel: 'Correct crowding or spacing discreetly',
    recommendedSlug: 'invisalign',
    recommendedDoctorId: 'dr-ananya-kulkarni',
    rationale:
      'Invisalign clear aligners gently guide teeth into harmony without metal brackets or lifestyle disruption.'
  },
  {
    id: 'refine',
    label: 'Refine Shape & Harmony',
    sublabel: 'Fix chips, symmetry, or upgrade aesthetics',
    recommendedSlug: 'cosmetic-dentistry',
    recommendedDoctorId: 'dr-arjun-deshmukh',
    rationale:
      'Minimal-prep porcelain veneers or biomimetic edge bonding refine proportion while preserving healthy enamel.'
  },
  {
    id: 'transform',
    label: 'Complete Smile Makeover',
    sublabel: 'Full-smile design uniting balance & luster',
    recommendedSlug: 'smile-makeovers',
    recommendedDoctorId: 'dr-arjun-deshmukh',
    rationale:
      'A multi-disciplinary Digital Smile Design roadmap tailored around your facial aesthetics and bite comfort.'
  },
  {
    id: 'replace',
    label: 'Replace a Missing Tooth',
    sublabel: 'Permanent, natural-feeling stability',
    recommendedSlug: 'dental-implants',
    recommendedDoctorId: 'dr-vikramaditya-rao',
    rationale:
      '3D CBCT-guided dental implants restore natural chewing confidence and seamless gum-line emergence.'
  },
  {
    id: 'relief',
    label: 'Save & Soothe a Sensitive Tooth',
    sublabel: 'Gentle relief for deep ache or decay',
    recommendedSlug: 'root-canal-treatment',
    recommendedDoctorId: 'dr-vikramaditya-rao',
    rationale:
      'Micro-endodontic care relieves discomfort quietly and preserves your natural tooth structure.'
  }
];
