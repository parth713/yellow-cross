export interface Page {
  name: string;
  slug: string;
  path: string;
}

/**
 * Helper to auto-create route path
 */
const withPath = (page: Omit<Page, 'path'>): Page => ({
  ...page,
  path: `/pages/${page.slug}`
});

/**
 * MUST exactly match /pages folder names
 */
const rawPages = [
  { name: 'Admin', slug: 'admin' },
  { name: 'Antitrust & Competition', slug: 'antitrust-competition' },
  { name: 'Appellate Practice', slug: 'appellate-practice' },
  { name: 'Aviation Law', slug: 'aviation-law' },
  { name: 'Bankruptcy Management', slug: 'bankruptcy-management' },
  { name: 'Calendar & Scheduling', slug: 'calendar-scheduling' },
  { name: 'Case Management', slug: 'case-management' },
  { name: 'Civil Rights', slug: 'civil-rights' },
  { name: 'Class Action', slug: 'class-action' },
  { name: 'Client CRM', slug: 'client-crm' },
  { name: 'Communication', slug: 'communication' },
  { name: 'Compliance', slug: 'compliance' },
  { name: 'Construction Law', slug: 'construction-law' },
  { name: 'Consumer Protection', slug: 'consumer-protection' },
  { name: 'Contract Management', slug: 'contract-management' },
  { name: 'Corporate Governance', slug: 'corporate-governance' },
  { name: 'Court Docket', slug: 'court-docket' },
  { name: 'Criminal Defense', slug: 'criminal-defense' },
  { name: 'Cybersecurity Legal', slug: 'cybersecurity-legal' },
  { name: 'Data Privacy', slug: 'data-privacy' },
  { name: 'Document Management', slug: 'document-management' },
  { name: 'eDiscovery', slug: 'ediscovery' },
  { name: 'Education Law', slug: 'education-law' },
  { name: 'Employment Law', slug: 'employment-law' },
  { name: 'Energy & Utilities', slug: 'energy-utilities' },
  { name: 'Environmental Law', slug: 'environmental-law' },
  { name: 'Estate Planning', slug: 'estate-planning' },
  { name: 'Family Law', slug: 'family-law' },
  { name: 'Financial Services', slug: 'financial-services' },
  { name: 'Franchise Law', slug: 'franchise-law' },
  { name: 'Government Contracts', slug: 'government-contracts' },
  { name: 'Healthcare Law', slug: 'healthcare-law' },
  { name: 'Immigration Law', slug: 'immigration-law' },
  { name: 'Insurance Defense', slug: 'insurance-defense' },
  { name: 'Integration', slug: 'integration' },
  { name: 'Intellectual Property', slug: 'intellectual-property' },
  { name: 'International Trade', slug: 'international-trade' },
  { name: 'Labor Relations', slug: 'labor-relations' },
  { name: 'Landlord & Tenant', slug: 'landlord-tenant' },
  { name: 'Legal Research', slug: 'legal-research' },
  { name: 'Litigation Management', slug: 'litigation-management' },
  { name: 'Maritime Law', slug: 'maritime-law' },
  { name: 'Mediation & ADR', slug: 'mediation-adr' },
  { name: 'Mergers & Acquisitions', slug: 'mergers-acquisitions' },
  { name: 'Municipal Law', slug: 'municipal-law' },
  { name: 'Non-Profit Law', slug: 'non-profit-law' },
  { name: 'Personal Injury', slug: 'personal-injury' },
  { name: 'Pro Bono', slug: 'pro-bono' },
  { name: 'Real Estate Transactions', slug: 'real-estate-transactions' },
  { name: 'Reporting & Analytics', slug: 'reporting-analytics' },
  { name: 'Securities Law', slug: 'securities-law' },
  { name: 'Security', slug: 'security' },
  { name: 'Social Security', slug: 'social-security' },
  { name: 'Sports & Entertainment', slug: 'sports-entertainment' },
  { name: 'Task & Workflow', slug: 'task-workflow' },
  { name: 'Tax Law', slug: 'tax-law' },
  { name: 'Technology Transactions', slug: 'technology-transactions' },
  { name: 'Telecommunications', slug: 'telecommunications' },
  { name: 'Time & Billing', slug: 'time-billing' },
  { name: 'Veterans Affairs', slug: 'veterans-affairs' },
  { name: 'White Collar Crime', slug: 'white-collar-crime' }
];

export const pagesData: Page[] = rawPages.map(withPath);
