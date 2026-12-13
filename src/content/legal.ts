/**
 * Website Disclaimer, Terms of Use and Privacy Policy.
 *
 * Works as is: until the details below are filled in, the pages name "the <site name> volunteer team" as the
 * operator and grievance contact, and use the site's contact email (SITE_CONTACT_EMAIL on the server).
 * Fill them in later, for example once a lawyer has reviewed the text or a trust or society is registered.
 */
export const legalDetails = {
  /** Shows a "this page may change" note at the top of each page. */
  underReview: true,
  lastUpdated: '14 December 2026',
  /** Optional. Blank: ORG_LEGAL_NAME from the server, else "the <site name> volunteer team". */
  operatorName: '',
  /** Optional. Blank name: the volunteer team; blank email: the site's contact email; blank address: not shown. */
  grievanceOfficer: { name: '', email: '', address: '' },
  /** Optional, e.g. "Coimbatore, Tamil Nadu". Blank: "competent courts in India". */
  courts: '',
  /** Days we keep proof documents after review. Must match app.proofs.keep-days on the server. */
  proofKeepDays: 90,
};

/** A paragraph (supports **bold**), a sub-heading, a bullet list or a table. */
export type LegalBlock = string | { h: string } | { list: string[] } | { table: { head: string[]; rows: string[][] } };

export type LegalDoc = { slug: 'disclaimer' | 'terms' | 'privacy'; title: string; description: string; blocks: LegalBlock[] };

export const disclaimer: LegalDoc = {
  slug: 'disclaimer',
  title: 'Disclaimer',
  description: 'What this site is, and what it is not.',
  blocks: [
    "**Not affiliated with Isha Foundation.** {site} is an independent, non-commercial community website run by volunteers. It is not affiliated with, endorsed by, sponsored by or operated by Isha Foundation, Isha Outreach, Sadhguru or any related entity. \"Isha\", \"Sadhguru\", \"Inner Engineering\" and related names and marks belong to their respective owners. We mention them only to describe programs and resources that members practise or refer to.",
    "**For official information, go to the source.** Program details, schedules, registrations, fees, teacher certification and donations to Isha Foundation are handled only through Isha's official websites and centres. Where we link to them, those links are for convenience. Nothing on this site is an official statement of Isha Foundation.",
    "**Member listings are not endorsements.** Centres, teachers, initiatives, stories, resources and shop items are submitted by members. Volunteers review each listing before it appears, and may look at a proof document a member provides. That review is a basic check, not a verification, certification or guarantee. A \"verified\" label means only that a volunteer saw a document that appeared to support the listing at the time. Please confirm details directly with the centre, teacher or seller before you rely on them.",
    "**Not medical, psychological or professional advice.** Content about meditation, yoga, health, food or wellbeing is shared for general information and inspiration. It is not a substitute for advice from a qualified doctor, therapist or other professional. If you have a health condition, are pregnant, or are unsure whether a practice is right for you, consult a qualified professional and learn practices from a properly trained instructor.",
    "**Community shop.** The shop section lets members show things they make, grow or have the right to sell. We never take payment, hold money, ship goods or act as an agent for either side. Buyers and sellers deal directly and agree payment and delivery between themselves, at their own risk. We are not a party to any sale and are not responsible for the quality, safety, legality or delivery of any item.",
    "**Maps and locations.** Map positions are approximate. Meditator profiles show only an approximate point inside the member's chosen city, never a home address. Map imagery comes from third parties (see the Privacy Policy) and may be out of date.",
    '**External links.** We link to websites we do not control, including official Isha sites, members\' websites and WhatsApp. We are not responsible for their content, availability or privacy practices.',
    '**No warranty.** The site is provided free of charge, "as is" and "as available", by volunteers in their spare time. We do our best to keep it accurate and online, but we make no promise that it is complete, current or error-free, or that it will always be available.',
    '**Images.** Photographs are used with credit under their stated licences, or with permission. If you believe any content on this site infringes your rights, write to {contactEmail} and we will review and, where appropriate, remove it promptly.',
  ],
};

export const terms: LegalDoc = {
  slug: 'terms',
  title: 'Terms of Use',
  description: 'The rules for using the site and adding to it.',
  blocks: [
    'These Terms are an agreement between you and {operator} ("we", "us"), the volunteer group that runs {site}. By using the site or creating an account, you agree to these Terms, the Disclaimer and the Privacy Policy. If you do not agree, please do not use the site.',
    { h: '1. Who may use the site' },
    'Anyone may browse the site without an account. To create an account, list anything or interact with listings, you must be at least 18 years old.',
    { h: '2. Your account' },
    'You sign in with a one-time code sent to your email, or with Google. You are responsible for keeping access to your email or Google account secure, and for everything done through your account. Give accurate information and keep it up to date. One account per person. We may suspend or close an account that breaks these Terms.',
    { h: '3. What you can post' },
    'Members can submit centres, teachers, a meditator profile, initiatives, stories, resource links, cities and shop items ("your content"). When you submit content, you confirm that:',
    {
      list: [
        'it is true and not misleading, and you have the right to share it, including any photos and the contact details of other people;',
        'if you list a centre or teacher, you are that teacher, run that centre, or have their permission;',
        'any proof document you upload (such as a certificate, letter or ID card) is genuine and yours to share, and you have hidden any details on it that are not needed for review, such as ID numbers;',
        'it does not claim to be official Isha Foundation content, and does not use the Isha or Sadhguru name, logo or photos in a way that suggests endorsement.',
      ],
    },
    'You keep ownership of your content. You give us a free, worldwide, non-exclusive licence to host, display, resize and share it on the site, for as long as it is listed and for a reasonable time afterwards in backups. You can edit or withdraw your content at any time.',
    { h: '4. Review and moderation' },
    'Volunteers review submissions before they appear and may approve, reject, edit for format, hide or remove any content, with or without giving a reason. Review is a basic check only (see the Disclaimer). We may remove content that we believe breaks these Terms or the law, and we will act on valid orders from a court or government authority as required by Indian law.',
    { h: '5. Things you must not do' },
    "In line with Rule 3(1)(b) of India's Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, you must not post, share or upload anything that:",
    {
      list: [
        'belongs to someone else and you have no right to share;',
        'is defamatory, obscene, pornographic, harassing, hateful, or insulting on grounds of religion, caste, gender or ethnicity;',
        'is harmful to children;',
        'infringes any patent, trademark, copyright or other proprietary right;',
        'deceives or misleads about its origin, or is knowingly false;',
        'impersonates another person, or falsely claims to be an Isha teacher, volunteer or centre;',
        'threatens the unity, integrity, defence, security or sovereignty of India, public order, or friendly relations with other states;',
        'contains malware or anything designed to disrupt computer systems;',
        'breaks any law in force.',
      ],
    },
    'You also must not: scrape or bulk-download the directory; use contact details from the site for spam, marketing or fundraising; try to get around sign-in limits or security; or sell anything through the shop that is Isha-branded, presented as consecrated or official, illegal, unsafe, or a medicine or medical device.',
    { h: '6. Community shop' },
    'Sellers list items under the shop rules shown on the listing form. We do not take payment or handle delivery. Any sale is a contract between buyer and seller only. Sellers are responsible for complying with any law that applies to what they sell, including food safety, consumer protection and tax laws.',
    { h: '7. Our content and names' },
    'The site\'s design, code, text and the name "{site}" are ours or used with permission. Names and marks of Isha Foundation and others belong to their owners (see the Disclaimer). Photographs are credited under their licences.',
    { h: '8. Reporting content and grievances' },
    'If you see content that breaks these Terms or the law, or that infringes your rights, use the Feedback page or write to our Grievance Officer:',
    { list: ['Name: {grievanceName}', 'Email: {grievanceEmail}', 'Address: {grievanceAddress}'] },
    "We will acknowledge a complaint within 24 hours and aim to resolve it within 15 days. A request to remove content that exposes someone's private areas, shows them in a sexual act or impersonates them will be acted on within 24 hours.",
    { h: '9. Liability' },
    'The site is free and run by volunteers. To the fullest extent the law allows, we are not liable for any indirect or consequential loss, or for any loss arising from member content, dealings between members, shop sales, or reliance on listings. Nothing in these Terms limits liability that cannot be limited by law.',
    { h: '10. Ending your use' },
    'You can stop using the site at any time and delete your account from your profile page (see the Privacy Policy). We may suspend or end access for anyone who breaks these Terms.',
    { h: '11. Changes' },
    'We may update these Terms. We will post the new version here with a new date and, for significant changes, email registered members before they take effect.',
    { h: '12. Governing law' },
    'These Terms are governed by the laws of India. {courts} have exclusive jurisdiction, subject to any rights you have under the mandatory consumer or data protection laws of your own country.',
  ],
};

export const privacy: LegalDoc = {
  slug: 'privacy',
  title: 'Privacy Policy',
  description: 'What we collect, why, who handles it, and your rights.',
  blocks: [
    "We collect only what the site needs to run a reviewed community directory, we never sell personal data, and we run no advertising or tracking analytics. {operator} (\"we\") is the Data Fiduciary under India's Digital Personal Data Protection Act, 2023 (\"DPDP Act\"), and the controller for the purposes of the EU and UK GDPR.",
    { h: '1. What we collect and why' },
    {
      table: {
        head: ['What', 'When', 'Why', 'Who can see it'],
        rows: [
          ['Email address', 'You sign in', 'Send sign-in codes, identify your account, contact you about your listings', 'Only you and our volunteer admins'],
          ['Name and profile picture from Google', 'You choose Google sign-in', 'Show your name in your account', 'You and admins'],
          ['When you agreed to these terms', 'You create an account', 'Record your consent and age confirmation', 'Admins'],
          ['One-time sign-in code', 'You request a code', 'Sign you in (stored only as a hash, valid 10 minutes)', 'No one'],
          ['Meditator profile: display name, city, an approximate point inside that city, about, practices, languages, whether you are open to connect or volunteer', 'You create a profile', 'Show you on the community map', 'Public, unless you hide or delete it'],
          ['Listing details: names, addresses, phone, email, photos, languages, hours, links, and any WhatsApp number or website you add', 'You submit a listing', 'Publish the listing after review', 'Public once approved'],
          ['Proof documents (certificate, letter or ID card)', 'You upload proof with a listing', 'Help a volunteer check the listing', 'Only volunteer admins; stored privately'],
          ['Review notes: status, rejection reason, reviewer, dates', 'We review your listing', 'Run the review process', 'You and admins'],
          ['Likes, "helpful" votes and support for initiatives', 'You click them', 'Show counts and remember your choice', 'Counts are public; your identity is not'],
          ['Feedback: name, email, message', 'You send feedback', 'Reply and improve the site', 'Admins'],
          ['IP address and basic request data', 'You visit the site', 'Limit sign-in abuse, keep the service secure', 'Our hosting providers and admins, in security logs'],
        ],
      },
    },
    'When you list a centre, initiative or shop item, you may give us another person\'s contact details. Only do this with their permission.',
    'Our legal basis is your consent, given when you create an account or submit content, and for security logs our legitimate use of keeping the service safe (DPDP Act section 7; GDPR article 6(1)(a) and 6(1)(f)). You can withdraw consent at any time.',
    { h: '2. What we do not do' },
    'We do not sell or rent personal data, show ads, use advertising or analytics cookies, profile you, or share your data with Isha Foundation. We do not ask for Aadhaar, government ID numbers, health information or payment details. Please hide any ID number on a proof document before uploading it.',
    { h: '3. Cookies and browser storage' },
    'We set no cookies. Your browser stores your sign-in token in local storage so you stay signed in for up to 30 days, and a note that you dismissed the sample-data notice for that session. Signing out removes the token. Third-party services listed below may set their own cookies.',
    { h: '4. Services that process data for us' },
    {
      table: {
        head: ['Service', 'What it does', 'Data involved', 'Where'],
        rows: [
          ['Neon', 'Database', 'All account and listing data', 'Singapore'],
          ['Render', 'Runs our server', 'All data passing through the server, server logs, IP addresses', 'Singapore'],
          ['Cloudflare (Pages and R2)', 'Serves the website; stores photos, proof documents and weekly database backups in a private bucket', 'Uploaded files, backups, IP addresses', 'Global network'],
          ['Brevo', 'Sends sign-in code emails', 'Email address, the code', 'European Union'],
          ['Google', 'Google sign-in, and web fonts', 'Your Google sign-in data if you choose it; IP address for fonts', 'United States and global'],
          ['GitHub Actions', 'Runs the weekly backup job', 'Database backup in transit', 'United States and global'],
          ['UptimeRobot', 'Checks that the site is up', 'No personal data', ''],
        ],
      },
    },
    'Your browser also contacts these services directly when you use maps, so they see your IP address: OpenStreetMap (map tiles, and the place names you type in the city search, via Nominatim), Esri ArcGIS (satellite imagery on the globe), unpkg (globe textures), Wikimedia Commons and Unsplash (photos). Their own privacy policies apply.',
    'We may also disclose data when Indian law, a court or a government authority lawfully requires it.',
    { h: '5. Transfers outside India' },
    "Our servers are in Singapore, and some providers above are in the EU, the US and elsewhere. The DPDP Act allows transfer to countries the Central Government has not restricted; we will stop using any provider in a country it restricts. For users in the EU or UK, we rely on our providers' Standard Contractual Clauses or equivalent safeguards.",
    { h: '6. How long we keep data' },
    {
      table: {
        head: ['Data', 'How long'],
        rows: [
          ['Sign-in codes', '10 minutes, then unusable'],
          ['Account, profile and listings', 'Until you delete your account from your profile page, which removes them straight away'],
          ['Proof documents', '{proofKeepDays} days after a volunteer approves or rejects the listing, then deleted automatically'],
          ['Security and server logs', 'At least 1 year, as the DPDP Rules require, then deleted'],
          ['Backups', 'Copies made before a deletion may remain in backups until those backups are replaced'],
        ],
      },
    },
    { h: '7. Your rights' },
    'Wherever you live, you can ask us to:',
    {
      list: [
        'tell you what personal data we hold about you and who we have shared it with;',
        'correct or update it;',
        'delete it and close your account (you can also do this yourself from your profile page);',
        'withdraw your consent, which stops further use (it does not undo what happened before);',
        'name someone to exercise these rights for you if you die or become unable to (DPDP Act section 14).',
      ],
    },
    'If you are in the EU or UK, you also have the rights to data portability, to object, and to complain to your local data protection authority.',
    'To use any of these rights, write to {contactEmail} from the email linked to your account. If you are not satisfied, you can escalate to our Grievance Officer (below), and then to the Data Protection Board of India.',
    { h: '8. Security' },
    'The site uses HTTPS throughout. Sign-in codes are stored only as hashes and are rate-limited. Proof documents sit in a private bucket that only admins can open. Admin access is limited to named volunteers. No system is perfectly secure. If a breach affects your personal data, we will tell you and the Data Protection Board of India without delay, as the DPDP Act and Rules require.',
    { h: '9. Children' },
    'Accounts are for people aged 18 and over. We do not knowingly collect personal data from children. If you believe a child has given us data, contact us and we will delete it.',
    { h: '10. Grievance Officer and contact' },
    { list: ['Grievance Officer: {grievanceName}', 'Email: {grievanceEmail}', 'Address: {grievanceAddress}'] },
    'We acknowledge complaints within 24 hours and aim to resolve them within 15 days.',
    { h: '11. Changes to this policy' },
    'We will post any update here with a new date. For significant changes we will email registered members before they take effect.',
  ],
};

export const legalDocs = { disclaimer, terms, privacy };
