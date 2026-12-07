
import dataEntry from './assets/services/data-entry.jpg'
import dataCleaning from './assets/services/data-cleaning.jpg'
import pdfToExcel from './assets/services/pdf-to-excel.jpg'
import leadGeneration from './assets/services/lead-generation.jpg'
import latex from './assets/services/latex.jpg'
import prospectList from './assets/services/prospect-list.jpg'
import crm from './assets/services/crm.jpg'
import qualityChecks from './assets/services/quality-checks.jpg'
import automation from './assets/services/automation.jpg'


// Edit this file to update the portfolio content.
export const profile = {
  name: 'Fathima Shifra',
  short: 'Fathima Shifra',
  role: 'Virtual Assistant for Data Entry and Lead Generation',
  lead: 'I turn messy information into clean, organised data and build targeted lead lists you can use right away. As a computer science graduate with a quality-assurance mindset, I check every row before I deliver it.',
  // Paste your Fiverr gig or profile link here. Leave empty to scroll to the top instead.
  fiverr: 'https://www.fiverr.com/s/P4wKGVo',
}
export const about = [
  'I’m a computer science graduate from Sri Lanka who helps businesses and founders with the repetitive work that eats up their day: typing data into spreadsheets, cleaning databases and finding the right prospects.',
  'My training in software quality, auditing and information security taught me to be careful and consistent, and to keep your data private. You get accurate work, clear communication and files that are ready to use.',
]
export const facts = [
  ['Based in', 'Sri Lanka (UTC+5:30)'],
  ['Focus', 'Data entry and lead generation'],
  ['Languages', 'English (fluent), Tamil (native)'],
  ['Education', 'B.Sc. (Hons) Computer Science and Technology'],
]
export const stats = [
  ['8', 'sample projects you can review'],
  ['9', 'services I can provide'],
  ['2', 'languages: English, Tamil'],
  ['2', 'data security and privacy standards studied'],
]
export const services = [
  ['grid', 'Data entry', 'Manual entry and copy-paste work into Excel, Google Sheets, forms and databases, with a second check on every batch.', dataEntry],
  ['sparkle', 'Data cleaning', 'Remove duplicates, fix formatting and standardise names, dates, phone numbers and categories.', dataCleaning],
  ['file', 'PDF and image to Excel', 'Turn invoices, forms and scanned documents into editable, well-structured tables.', pdfToExcel],
  ['target', 'B2B lead generation', 'Targeted lists of companies and decision makers that match your ideal customer.', leadGeneration],
  ['search', 'Academic Research & LaTeX', 'Conduct academic research, prepare research papers, format technical documents, and create professional reports using LaTeX.', latex],
  ['users', 'Prospect list building', 'Sort and score prospects by role, industry and location so outreach is easier.', prospectList],
  ['database', 'CRM and database upkeep', 'Keep records current, tagged and consistent in your CRM or spreadsheet.', crm],
  ['shield', 'Data quality checks', 'Spot checks, validation rules and a short error report so you can trust your data.', qualityChecks],
  ['bolt', 'Simple workflow automation', 'n8n workflows that move form leads into sheets or a CRM automatically.', automation],
]

export const samples = [
  { kind: 'leads', title: 'B2B Lead List: Startup Founders',
    goal: 'Build a targeted list of 500 startup founders for a software outreach campaign.',
    points: ['Defined the ideal customer by industry, company size and country.', 'Researched company, role, website and LinkedIn profile for every lead.', 'Verified emails and removed duplicates and invalid addresses.'],
    tools: 'Google Sheets, LinkedIn, email verification tools',
    deliver: 'A clean sheet with 10 columns, ready to import into any CRM.' },
  { kind: 'clean', title: 'Product Catalog Cleanup',
    goal: 'Clean a messy catalog of 2,000 product rows from several suppliers.',
    points: ['Removed duplicate rows and blank lines.', 'Standardised names, prices, units and categories.', 'Added data validation so new rows stay consistent.'],
    tools: 'Excel, Google Sheets',
    deliver: 'A cleaned workbook plus a short change log.' },
  { kind: 'pdf', title: 'Invoice PDFs to Excel',
    goal: 'Convert 150 scanned invoices into one searchable spreadsheet.',
    points: ['Entered date, invoice number, vendor and amount from each file.', 'Checked every total against the source document.', 'Formatted the sheet so it works with pivot tables.'],
    tools: 'Excel, PDF reader',
    deliver: 'One row per invoice and a list of any mismatches found.' },
  { kind: 'linkedin', title: 'Real Estate Agent Prospect Sheet',
    goal: 'Create a prospect list of 300 real estate agents in a chosen city.',
    points: ['Collected name, brokerage, profile link and public business details.', 'Scored each lead as hot, warm or cold with simple criteria.', 'Grouped leads by area to make outreach easy.'],
    tools: 'LinkedIn, Google Sheets',
    deliver: 'A scored and sorted prospect sheet with filters.' },
  { kind: 'flow', title: 'Form Leads to Sheet Automation',
    goal: 'Send website form submissions into a spreadsheet automatically.',
    points: ['Matched the form fields to the sheet columns.', 'Built an n8n workflow with a webhook and a filter for spam.', 'Tested with sample entries and wrote a one-page guide.'],
    tools: 'n8n, Google Sheets',
    deliver: 'A working workflow and a simple how-to document.' },
  { kind: 'research', title: 'Supplier Research Directory',
    goal: 'Find and compare 100 suppliers for an online store.',
    points: ['Searched the web using a checklist of must-have criteria.', 'Recorded prices, minimum orders, locations and contact pages.', 'Ranked the top ten suppliers with short notes.'],
    tools: 'Web research, Google Sheets',
    deliver: 'A comparison sheet with a ranked shortlist.' },

  // ---- LaTeX projects: REPLACE these with your real work ----
  
  { kind: 'research', title: 'LaTeX Technical Report',
    goal: 'Format a technical report with a cover page, table of contents and consistent styling.',
    points: ['Built a clean layout with automatic numbering and cross-references.', 'Added diagrams, code listings and captioned tables.', 'Checked page layout, fonts and spacing before delivery.'],
    tools: 'LaTex',
    deliver: 'A print-ready PDF and a reusable LaTeX template.' },
]
export const steps = [
  ['01', 'Brief', 'You tell me what you need, the format you want and your deadline. I ask questions until it is clear.'],
  ['02', 'Sample', 'I deliver a small batch first so you can confirm the quality and layout before I continue.'],
  ['03', 'Deliver', 'I complete the full task, check it twice and send it in the file format you asked for.'],
  ['04', 'Revise', 'You review the work and I fix anything you want changed, quickly and politely.'],
]
export const skills = {
  'Data and spreadsheets': ['Data entry','Fast, accurate typing','Data cleaning','Removing duplicates','Excel','Google Sheets','Formulas and filters','Data validation','PDF to Excel'],
  'Lead generation': ['B2B lead lists','Prospect research','Ideal customer profiles','Email finding and verification','LinkedIn research','Lead scoring','Web research'],
  'Research and documents': ['Academic research','LaTeX','Overleaf','BibTeX referencing','Technical report formatting'],
  'Tools and automation': ['Google Workspace','Microsoft Office','n8n workflows','Webhooks and APIs','MySQL','Python (basic)','JIRA'],
  'Soft skills': ['Attention to detail','Time management','Clear communication','Documentation and reporting','Analytical thinking','Following instructions','Confidentiality','Adaptability'],
}
export const jobs = [
  { title: 'Automation Engineer Intern', org: 'NextBiz (Pvt) Ltd.', points: [
    'Analysed business processes and requirements for an Order-to-Cash project.',
    'Built and tested n8n workflows using webhooks, API integration and conditional logic.',
    'Validated workflows so data moved reliably between systems.' ] },
  { title: 'Trainee Auditor', org: 'CPG Lanka', points: [
    'Support audit activities with careful documentation and compliance checks.',
    'Follow structured procedures and checklists to keep records complete and accurate.' ] },
]
export const training = [
  ['ISO/IEC 27001:2022', 'Information security principles, so your data is handled safely'],
  ['ISO/IEC 27701:2025', 'Privacy management and protection of personal information'],
  ['n8n Workflow Automation, Levels 1 and 2', 'Webhooks, API integration and error handling'],
  ['Software Testing Foundations', 'A quality mindset: checking work before it is delivered'],
]
export const education = [
  ['B.Sc. (Hons) Computer Science and Technology', 'Uva Wellassa University of Sri Lanka, 2022 to 2026'],
]