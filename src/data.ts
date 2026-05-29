export interface ServiceItem {
  name: string;
}

export interface ServiceGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface BookPublication {
  id: number;
  authors: string;
  title: string;
  edition: string;
  publisher: string;
}

export interface ResearchArticle {
  id: number;
  title: string;
  authors: string;
  journal: string;
  link: string;
}

export interface PatientResource {
  name: string;
  url: string;
  description: string;
  category: "all" | "skin" | "hair" | "other";
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "group-1",
    title: "Skin Diseases & General Dermatology",
    description: "Expert diagnostic care and comprehensive clinical treatments for fundamental skin health and disease management.",
    items: [
      "Consultation for all skin diseases",
      "Consultation for genital diseases",
      "Dermatoscopy and Wood's Lamp examination",
      "Skin Biopsy for precise diagnostic pathological analysis",
      "Wart and skin tag removal (advanced radiofrequency/electrocautery)",
      "Intra-lesional steroid injections for pathological scars",
      "Acne Therapy tailored to severity and skin type",
      "Phototherapy for Vitiligo and Psoriasis (targeted treatment)",
      "Clinical Dermatosurgery",
      "Vitiligo Surgery (grafting and cellular suspension transfers)",
      "Keloid Surgery & scar revision protocols"
    ]
  },
  {
    id: "group-2",
    title: "Hair & Nail Specialities",
    description: "Targeted clinical protocols and advanced therapies to address hair thinning, alopecia, and nail dystrophy.",
    items: [
      "Consultation for progressive hair loss and specialized hair diseases",
      "Consultation for nail diseases (fungal, dystrophic, or ingrown)",
      "Platelet Rich Plasma (PRP) therapy to stimulate follicle renewal",
      "Hair Transplantation with premium safety standards",
      "Pediatric skin and hair diseases management"
    ]
  },
  {
    id: "group-3",
    title: "Cosmetic & Aesthetic Procedures",
    description: "Honest, medical-grade aesthetic procedures designed to restore and rejuvenate with clinical elegance.",
    items: [
      "Cosmetic Procedures — personalized general aesthetics",
      "Chemical Peels (glycolic, salicylic, and combination peels)",
      "Medical-Grade Hydrafacials for deep skin restoration",
      "Mesobotox for skin texture smoothing and oil reduction",
      "Dark Circles advanced targeted treatments",
      "Skin Tightening by state-of-the-art Radio Frequency Laser"
    ]
  },
  {
    id: "group-4",
    title: "Laser Treatments",
    description: "High-precision laser applications to safely clear blemishes, reverse pigment damage, and remove unwanted hair.",
    items: [
      "Laser Hair Removal (clinically cleared parameters)",
      "Pigmentation Reduction Laser therapies",
      "Acne Scar Laser Treatment for skin surface remodelling"
    ]
  },
  {
    id: "group-5",
    title: "Plastic Surgery & Advanced Procedures",
    description: "Advanced reconstructive, corrective, and volume-restoring surgical procedures managed by specialized associates.",
    items: [
      "Excision procedures for benign and troublesome growths",
      "Autologous Fat Transplantation for biological hollow rejuvenation",
      "Benign Skin Cancer Excision with clear surgical margins",
      "Botox and Fillers for subtle, natural facial contouring"
    ]
  }
];

export const BOOK_PUBLICATIONS: BookPublication[] = [
  {
    id: 1,
    authors: "Viswanath, V. and Gopalani, V., 2016.",
    title: "Cosmetic Dermatology: A Practical And Evidence-Based Approach Volume 1 & Volume 2",
    edition: "1st ed.",
    publisher: "Delhi: John Wiley."
  },
  {
    id: 2,
    authors: "Viswanath, V., Gopalani, V., Jambhore M.",
    title: '"Infestations." In Singal, A. and Grover, C., 2016. Comprehensive Approach To Infections In Dermatology',
    edition: "1st ed.",
    publisher: "New Delhi: Jaypee Brothers Medical Publishers."
  },
  {
    id: 3,
    authors: "Vishalakshi Viswanath, Vinay Gopalani.",
    title: '"Cutaneous Adverse Drug Reactions to Antihypertensives." In Gupta, L. and Martin, A., 2018. IADVL\'s Textbook On Cutaneous Adverse Drug Reactions',
    edition: "1st ed.",
    publisher: "Mumbai: Bhalani Publishing House."
  }
];

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    id: 1,
    title: "A retrospective study of the utility of targeted phototherapy in vitiligo.",
    authors: "Raghuwanshi AD, Jambhore MW, Viswanath V, Gopalani V.",
    journal: "Indian J Dermatol Venereol Leprol. 2018 Jan-Feb;84(1):49-53.",
    link: "https://doi.org/10.4103/0378-6323.187684"
  },
  {
    id: 2,
    title: "Systemic sclerosis: current concepts in pathogenesis and therapeutic aspects of dermatological manifestations.",
    authors: "Viswanath V, Phiske MM, Gopalani VV.",
    journal: "Indian J Dermatol. 2013 Jul;58(4):255-68.",
    link: "https://www.ncbi.nlm.nih.gov/pubmed/23918994"
  },
  {
    id: 3,
    title: "Alopecia mucinosa responding to antileprosy treatment: are we missing something?",
    authors: "Joshi R, Gopalani V.",
    journal: "Indian J Dermatol. 2013 May;58(3):227-31.",
    link: "https://www.ncbi.nlm.nih.gov/pubmed/23723476"
  },
  {
    id: 4,
    title: "Websites on hair transplantation.",
    authors: "Gopalani V.",
    journal: "Indian J Dermatol Venereol Leprol. 2004 Jul-Aug;70(4):260-1.",
    link: "https://www.ncbi.nlm.nih.gov/pubmed/17642633"
  },
  {
    id: 5,
    title: "Psoriasis websites.",
    authors: "Gopalani V.",
    journal: "Indian J Dermatol Venereol Leprol. 2004 Jan-Feb;70(1):57-8.",
    link: "https://www.ncbi.nlm.nih.gov/pubmed/17642566"
  },
  {
    id: 6,
    title: "Dapsone-induced acute myopia.",
    authors: "Gopalani VV, More AS.",
    journal: "Indian J Dermatol Venereol Leprol. 2006 Nov-Dec;72(6):455-6.",
    link: "https://www.ncbi.nlm.nih.gov/pubmed/17179626"
  },
  {
    id: 7,
    title: "Web sites on adverse drug reactions and drug interactions.",
    authors: "Gopalani V.",
    journal: "Indian J Dermatol Venereol Leprol. 2005 Jan-Feb;71(1):60-2.",
    link: "https://www.ncbi.nlm.nih.gov/pubmed/16394372"
  }
];

export const PATIENT_RESOURCES: PatientResource[] = [
  {
    name: "Acne / Pimples",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_eaa91f0cb83c49afafff93286e045fea.pdf",
    description: "A comprehensive guide on managing active breakouts, preventing scarring, and understanding modern clinical treatments.",
    category: "skin"
  },
  {
    name: "Warts",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_182dc3a2448c4400878f8a0e8d0d13a8.pdf",
    description: "Understanding benign viral skin growths, safe clinical removal options, and treatment timeline expectations.",
    category: "skin"
  },
  {
    name: "Herpes Zoster",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_b4c0521a4b8e428f9281f592bbf479d2.pdf",
    description: "Crucial medical insights on symptoms, the critical value of early antiviral therapy, and subsequent recovery care.",
    category: "skin"
  },
  {
    name: "Molluscum",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_864e474ebdad48d6841647d9667ef44a.pdf",
    description: "Understanding molluscum contagiosum, a highly common, self-limiting skin condition frequently found in children.",
    category: "other"
  },
  {
    name: "Alopecia Areata",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_ed4d9c9b79474ee79739e7fba35b9422.pdf",
    description: "Coping with sudden, patchy immune-mediated hair loss and exploring progressive clinical regrowth treatments.",
    category: "hair"
  },
  {
    name: "Dandruff",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_01c9c970d9c54edea30732ea73d8caca.pdf",
    description: "Differentiating standard scalp scaling from seborrheic dermatitis, and maintaining healthy scalp conditions.",
    category: "hair"
  },
  {
    name: "Hair Loss",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_70780da8250f4b21badda45c3be3c6b8.pdf",
    description: "A detailed guide on hair growth cycles, chronic shedding triggers, and medically validated clinical therapies.",
    category: "hair"
  },
  {
    name: "Leprosy",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_e3c0d80c50df4602bd426dd2e85cabdc.pdf",
    description: "Public health information regarding symptoms, diagnosis, and cure of Hansen's disease through standard Multi-Drug Therapy.",
    category: "other"
  },
  {
    name: "Melasma",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_ff4e2b3e58f547d9ae1fd9c32dfda18f.pdf",
    description: "Managing acquired facial hyperpigmentation, understanding hormonal triggers, and the essential role of UV protection.",
    category: "skin"
  },
  {
    name: "Atopic Eczema",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_439a2ea16dc440ba9257091e2615390a.pdf",
    description: "Soothe dry, intensely itchy skin in both children and adults through modern moisturization and barrier protection.",
    category: "skin"
  },
  {
    name: "Vitiligo",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_dd5bdcd378984f4388265f0d713bbb53.pdf",
    description: "A supportive, clinical overview of pigment loss, available targeted phototherapies, and advanced surgical grafting.",
    category: "skin"
  },
  {
    name: "Fungal Disease",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_aae48534ec994fe5895f1e137992b85d.pdf",
    description: "Preventative tactics and clinical protocols for clearing stubborn superficial fungal infections of skin and nails.",
    category: "skin"
  },
  {
    name: "Urticaria",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_a007b5c702f24189a47e277c47add167.pdf",
    description: "Responding of sudden hives, identifying physical triggers and chronic idiopathic variations, and safe relief guidelines.",
    category: "skin"
  },
  {
    name: "Hyperhidrosis",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_9de7c958a60349328dbf3e72013f1ac8.pdf",
    description: "Coping with overactive sweat production in palms, feet, or underarms with dermatological procedures.",
    category: "other"
  },
  {
    name: "Hand Dermatitis",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_4a84659f220340b7bc540ab62d6737ca.pdf",
    description: "Protecting vulnerable hands from occupational chemicals, clinical irritants, and rebuilding natural epicuticular oils.",
    category: "skin"
  },
  {
    name: "Psoriasis",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_ae681f3aeeb94663943d245bd9d4f105.pdf",
    description: "Demystifying this chronic, immune-mediated scaling plaque condition, and exploring modern high-efficacy biologics.",
    category: "skin"
  },
  {
    name: "Chicken Pox",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_1907d016b6914c618091426f1c21733c.pdf",
    description: "Care instructions for chickenpox, including reducing fever safely, soothing itchiness, and preventing scarring.",
    category: "other"
  },
  {
    name: "Recurrent Boils",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_3a4d3f1bf47f43de81049eeca89fbd37.pdf",
    description: "Understanding deep bacterial hair follicle infections and professional hygiene and diagnostic steps to stop recurrence.",
    category: "skin"
  },
  {
    name: "Scabies",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_94f434c340df4a04bf519f40f90eb644.doc?dn=SCABIES.doc",
    description: "Steps for handling mite infestations, household application methods for permethrin, and laundry hygiene.",
    category: "skin"
  },
  {
    name: "Drug Reactions",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_890daf9693d34cf5ab55db729eeb6ce6.pdf",
    description: "Recognizing early-onset rashes, cutaneous changes, and identifying the causative systemic medications.",
    category: "other"
  },
  {
    name: "Adverse Drug Reactions",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_890daf9693d34cf5ab55db729eeb6ce6.pdf",
    description: "Identifying severe skin reactions, common triggers in everyday medicines, and emergency evaluation indicators.",
    category: "other"
  },
  {
    name: "Androgenetic Alopecia",
    url: "https://www.thaneskincentre.com/_files/ugd/edef2e_78f93de6dbe14baa9747bb8e47aab156.pdf",
    description: "A modern medical breakdown of pattern baldness, genetic triggers, of both male and female patients.",
    category: "hair"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: "What conditions does Thane Skin Centre treat?",
    answer: "Thane Skin Centre provides clinical diagnosis and advanced therapy for all skin, hair, nail, and genital diseases. This includes childhood/pediatric skin conditions, severe infections, auto-immune conditions like psoriasis and systemic sclerosis, pigment disorders like vitiligo, hair loss disorders (alopecia), and medical aesthetic and laser procedures."
  },
  {
    id: 2,
    question: "Is Dr. Vinay Gopalani available for teleconsultation?",
    answer: "Yes, teleconsultation is offered specifically for existing patients who need follow-up care or treatment adjustment. To request a teleconsultation, you can email support@thaneskincentre.com with the subject line 'Request for teleconsultation'. Once received, our clinical staff will schedule a slot and advise you accordingly."
  },
  {
    id: 3,
    question: "How do I book an appointment at the clinic?",
    answer: "You can book an appointment by calling the clinic directly at 9820602428 or through WhatsApp at +919820602428. Because the clinic operates strictly 'By Appointment Only', we strongly recommend booking a slot in advance to ensure minimal waiting times."
  },
  {
    id: 4,
    question: "What are the clinic timings?",
    answer: "The clinic is open from Monday to Saturday, between 9:30 AM and 8:00 PM. Please note that appointments are required. Sunday is our weekly closed day."
  },
  {
    id: 5,
    question: "Is the clinic open on Sundays?",
    answer: "No, Thane Skin Centre remains fully closed on Sundays. Standard hours are Monday through Saturday, from 9:30 AM to 8:00 PM by pre-booked slots."
  },
  {
    id: 6,
    question: "What cosmetic procedures are available at the clinic?",
    answer: "We offer several safe, evidence-based aesthetic procedures. These include specialized chemical peels for hyperpigmentation and acne, Hydrafacials for epidermal rejuvenation, Mesobotox, dark circles treatment, RF skin tightening, and micro-needling. Reconstructive treatments are planned with extreme clinical care."
  },
  {
    id: 7,
    question: "Does the clinic treat children with skin conditions?",
    answer: "Yes, pediatric dermatology is one of Dr. Vinay Gopalani's major interest areas. We treat infants, toddlers, and teenagers for skin allergies, atopic eczema, viral rashes, molluscum contagiosum, and genetic hair/nail conditions with empathetic, child-friendly counseling."
  },
  {
    id: 8,
    question: "What centers or institutions is the clinic affiliated with?",
    answer: "Thane Skin Centre is directly affiliated to Disha Skin and Laser Institute. For patients requiring state-of-the-art laser treatments, surgical grafting, fat transfer, or highly specialized micro-procedures, we utilize the advanced infrastructure at Disha's laser and surgical facilities. Dr. Gopalani is also an Honorary Consultant at Thane's reputed Bethany Hospital."
  },
  {
    id: 9,
    question: "Where exactly is Thane Skin Centre located?",
    answer: "The clinic is centrally located in Thane West at: 104, Sopan Society B Wing, Ram Maruti Road, Thane (West). Key local landmarks are: directly Opposite ICICI Bank and Opposite the prominent Gajanan Maharaj Mandir on Ram Maruti Road, making it extremely easy to access by both private and public transport."
  },
  {
    id: 10,
    question: "Does the clinic provide safe laser treatments?",
    answer: "Yes, we offer advanced laser procedures, including Laser Hair Removal, Pigmentation Reduction Lasers, and Laser resurfacing for deep Acne Scars. All parameters are adjusted safely by seasoned dermatologists based on your skin classification."
  }
];
