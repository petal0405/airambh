// All content here is fictitious dummy data, structured so it can be indexed by a RAG chatbot later.

export const brand = {
  name: 'Airambh Academy',
  tagline: 'Learn to build and lead with Agentic AI',
  email: 'hello@airambh-demo.example',
  phone: '+91 98765 43210',
  address: '4th Floor, Demo Towers, MG Road, Bengaluru 560001, India',
  hours: 'Mon–Fri, 10:00 am – 6:00 pm IST',
}

export const course = {
  title: 'Agentic AI: From Prompts to Production Agents',
  format: 'Live online, instructor-led',
  start: 'Saturday, 2 January 2027',
  time: '10:00 am – 4:00 pm IST (with a 60-minute lunch break)',
  seats: 20,
  modulePrice: 4000,
  fullPrice: 14000,
  modules: [
    {
      n: 1,
      date: 'Sat, 2 Jan 2027',
      title: 'Foundations of Agentic AI',
      summary: 'What makes an AI system "agentic"? LLM basics, tool use, memory and planning loops.',
      topics: ['LLMs vs agents', 'Reasoning and planning patterns', 'Function / tool calling', 'Hands-on: your first agent'],
    },
    {
      n: 2,
      date: 'Sat, 9 Jan 2027',
      title: 'Prompting, Context & Retrieval',
      summary: 'Designing reliable prompts and giving agents the right knowledge with RAG.',
      topics: ['Prompt patterns that scale', 'Embeddings and vector search', 'Chunking and grounding', 'Hands-on: a document Q&A agent'],
    },
    {
      n: 3,
      date: 'Sat, 16 Jan 2027',
      title: 'Tools, Workflows & Multi-Agent Systems',
      summary: 'Connect agents to APIs and orchestrate several agents working together.',
      topics: ['Designing tool interfaces', 'Orchestration patterns', 'Human-in-the-loop checkpoints', 'Hands-on: research + writer agent team'],
    },
    {
      n: 4,
      date: 'Sat, 23 Jan 2027',
      title: 'Evaluation, Safety & Governance',
      summary: 'Measure quality, reduce risk and put guardrails around autonomous behaviour.',
      topics: ['Evals and test sets', 'Guardrails and red-teaming', 'Privacy and compliance basics', 'Hands-on: build an eval harness'],
    },
    {
      n: 5,
      date: 'Sat, 30 Jan 2027',
      title: 'Capstone: Ship an Agent',
      summary: 'Design, build and present a working agent for a real use case of your choice.',
      topics: ['Scoping a use case', 'Observability and cost control', 'Deployment considerations', 'Capstone demos and feedback'],
    },
  ],
}

export const individualFaqs = [
  { q: 'Who is the Agentic AI course for?', a: 'Working professionals, founders, product managers, analysts and developers who want a practical understanding of AI agents. Modules 1 and 2 need no coding; modules 3 to 5 include light Python.' },
  { q: 'When does the course run and how long is each session?', a: 'The course runs on five consecutive Saturdays in January 2027: 2, 9, 16, 23 and 30 January. Each session is from 10:00 am to 4:00 pm IST with a one-hour lunch break.' },
  { q: 'How much does it cost?', a: 'Each module costs ₹4,000. The full five-module course costs ₹14,000, which saves ₹6,000 compared with buying all modules individually.' },
  { q: 'Can I join only some modules?', a: 'Yes. You can choose individual modules at ₹4,000 each. Note that later modules build on earlier ones, so we recommend the full course if you are new to agents.' },
  { q: 'How many seats are available?', a: 'The January 2027 cohort is limited to 20 participants so every learner gets personal attention.' },
  { q: 'What if I miss a live session?', a: 'Every session is recorded and shared within 24 hours. Recordings stay available for 90 days after the cohort ends.' },
  { q: 'What do I need to attend?', a: 'A laptop, a stable internet connection, and a free account with any major LLM provider. Setup instructions are emailed one week before the start date.' },
  { q: 'Will I receive a certificate?', a: 'Yes. Participants who attend at least four of the five sessions and complete the capstone receive a digital certificate of completion.' },
  { q: 'How do I reserve a seat?', a: 'This is a demo website, so there is no live checkout. In the real programme, use the Contact page to request a seat and our team will reply with next steps.' },
]

export const teamsFaqs = [
  { q: 'What formats are available for teams?', a: 'We offer live online workshops, on-site bootcamps, multi-week cohorts and leadership briefings. All can be tailored to your industry and tools.' },
  { q: 'What is the minimum team size?', a: 'Custom programmes start at 10 participants. Smaller groups can join our open cohorts at a group discount.' },
  { q: 'Can the content be customised?', a: 'Yes. We run a discovery call, review your workflows and build exercises around your real use cases, using your approved tools and data policies.' },
  { q: 'How do you measure impact?', a: 'We run a pre- and post-programme skills assessment and agree on business KPIs (for example hours saved or tickets resolved) with L&D leaders before kickoff.' },
  { q: 'Do you handle confidential company data?', a: 'We recommend using sanitised or synthetic data in training. If you need to use internal data, we work within your environment under a signed NDA.' },
  { q: 'How is team pricing structured?', a: 'Pricing depends on duration, headcount and customisation. Share your requirements through the Contact page and we will send an indicative quote within two working days.' },
]

export const generalFaqs = [
  { q: 'What is Airambh Academy?', a: 'Airambh Academy (a fictitious demo brand) is a training academy that teaches professionals and organisations how to understand, build and govern agentic AI systems.' },
  { q: 'Are the classes live or recorded?', a: 'Flagship cohorts are live and instructor-led, with recordings provided to enrolled participants.' },
  { q: 'In which time zone are sessions held?', a: 'All times are in Indian Standard Time (IST, UTC+5:30).' },
  { q: 'How can I contact the team?', a: `Email ${brand.email} or call ${brand.phone} during ${brand.hours}.` },
]

export const teamTracks = [
  { title: 'AI Foundations for Everyone', length: '1 day', desc: 'A hands-on introduction to generative AI and agents for non-technical staff.' },
  { title: 'Agent Builders Bootcamp', length: '5 days', desc: 'Technical teams build and evaluate working agents on their own use cases.' },
  { title: 'Leadership Briefing', length: '3 hours', desc: 'Strategy, risk and ROI of agentic AI for executives and L&D leaders.' },
  { title: 'Responsible AI & Governance', length: '2 days', desc: 'Policies, guardrails and review processes for safe, compliant deployment.' },
]

export const testimonials = [
  { quote: 'The most practical AI course I have attended. We shipped an internal agent two weeks later.', name: 'Priya S.', role: 'Product Manager (fictional)' },
  { quote: 'Clear, hands-on and free of hype. Our whole analytics team now uses agents daily.', name: 'Rohan M.', role: 'Head of Analytics (fictional)' },
  { quote: 'Exactly what our L&D roadmap needed: measurable outcomes and great facilitation.', name: 'Anita K.', role: 'L&D Director (fictional)' },
]

export const lastUpdated = '1 December 2026'

export const privacy = [
  { h: '1. Introduction', p: `This Privacy Policy explains how ${brand.name} ("we", "us") collects, uses and protects personal information when you visit this website or interact with our programmes. This is a fictitious demo policy provided for illustration only.` },
  { h: '2. Information we collect', p: 'We may collect your name, email address, phone number, organisation and the message you send through our contact form. We also collect basic technical data such as browser type and pages visited, if analytics are enabled.' },
  { h: '3. How we use information', p: 'We use your information to respond to enquiries, deliver and improve our programmes, send course-related communication you have requested, and meet legal obligations. We do not sell personal information.' },
  { h: '4. Cookies', p: 'This demo website does not set tracking cookies. A production site may use essential cookies for functionality and optional analytics cookies, which you could control through your browser settings.' },
  { h: '5. Sharing of information', p: 'We share information only with service providers who help us run our programmes (for example video-conferencing and email tools), under confidentiality obligations, or where required by law.' },
  { h: '6. Data retention', p: 'Enquiry data is retained for up to 12 months. Participant records are retained for up to 3 years to issue certificates and handle support requests, after which they are deleted or anonymised.' },
  { h: '7. Your rights', p: `You may request access, correction or deletion of your personal information at any time by emailing ${brand.email}. We respond within 30 days.` },
  { h: '8. Security', p: 'We use reasonable technical and organisational measures to protect personal information. No method of transmission over the internet is completely secure.' },
  { h: '9. Children', p: 'Our programmes are intended for adults aged 18 and above. We do not knowingly collect information from children.' },
  { h: '10. Changes to this policy', p: 'We may update this policy from time to time. The "last updated" date at the top shows when changes were made.' },
  { h: '11. Contact', p: `Questions about privacy can be sent to ${brand.email}.` },
]

export const terms = [
  { h: '1. Acceptance of terms', p: 'By accessing this website or enrolling in a programme you agree to these Terms & Conditions. This is a fictitious demo document.' },
  { h: '2. Programmes and schedule', p: 'Programme dates, timings (IST), content and instructors are published on the website and may change. We will notify enrolled participants of material changes by email.' },
  { h: '3. Eligibility and enrolment', p: 'Participants must be 18 or older. Enrolment is confirmed only after we acknowledge your request in writing and any applicable fee is received. Seats are limited and allocated on a first-confirmed basis.' },
  { h: '4. Fees', p: 'Fees are listed in Indian Rupees (INR) and may include applicable taxes. Current course pricing: ₹4,000 per module or ₹14,000 for the full five-module course.' },
  { h: '5. Acceptable use', p: 'Participants must not share live-session links, disrupt sessions, or use programme materials to harass others or violate any law.' },
  { h: '6. Recordings and materials', p: 'Session recordings and materials are for the enrolled participant\'s personal use. Redistribution or resale without written permission is prohibited.' },
  { h: '7. Intellectual property', p: 'All content, slides, code samples and branding are owned by us or our licensors. Participants retain ownership of their own capstone projects.' },
  { h: '8. Certificates', p: 'Certificates are issued to participants meeting the attendance and capstone requirements stated on the course page.' },
  { h: '9. Disclaimer', p: 'Programmes are educational. We do not guarantee any specific career, business or financial outcome. AI tools can produce incorrect output; you are responsible for verifying results.' },
  { h: '10. Limitation of liability', p: 'To the extent permitted by law, our total liability for any claim is limited to the fees you paid for the relevant programme.' },
  { h: '11. Cancellation by us', p: 'If a cohort is cancelled or rescheduled by us, participants may choose a full refund or transfer to a future cohort.' },
  { h: '12. Governing law', p: 'These terms are governed by the laws of India, with courts at Bengaluru having exclusive jurisdiction.' },
  { h: '13. Contact', p: `Questions about these terms: ${brand.email}.` },
]

export const refund = [
  { h: '1. Overview', p: 'We want you to feel confident enrolling. This fictitious demo policy explains when refunds, transfers and credits apply.' },
  { h: '2. Individual modules (₹4,000 each)', p: 'A request made at least 7 days before the module date receives a 100% refund. A request made 3 to 6 days before receives a 50% refund. Requests made less than 3 days before, or after the session, are not eligible for a refund.' },
  { h: '3. Full course (₹14,000)', p: 'A request made at least 7 days before the first session (2 January 2027) receives a 100% refund. After the course begins, the refund equals the fee paid minus ₹4,000 for each module already held, less a 5% administrative charge, if requested before the second session.' },
  { h: '4. Transfers', p: 'Instead of a refund, you may transfer your enrolment to a future cohort once, free of charge, if you notify us at least 3 days before your first attended session.' },
  { h: '5. Cohort cancelled by us', p: 'If we cancel or reschedule a cohort, you may choose a 100% refund or a transfer to the next available cohort.' },
  { h: '6. Missed sessions', p: 'Missing a session does not entitle you to a refund, but you will receive the recording within 24 hours.' },
  { h: '7. How to request', p: `Email ${brand.email} with the subject "Refund request", your full name and the programme name. Approved refunds are processed to the original payment method within 7 to 10 working days.` },
  { h: '8. Team and corporate programmes', p: 'Custom team programmes follow the cancellation terms in the signed proposal.' },
]
