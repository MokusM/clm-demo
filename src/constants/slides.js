const reference = (title, journal, year, pages) => `Sample A. et al. ${title}. ${journal} (demo), ${year}; ${pages}.`;

const link = 'Mental health in numbers (demo), 2018. https://example.com/mental-health. Accessed 11.05.2020';

const classification = 'LM-10 classification of diseases (demo), 2016 edition. https://example.com/lm-10';

export const keyMessage = (slide) => `loremex_${slide.id}`;

export const slides = [
	{
		id: 'start',
		name: 'Start',
		references: null,
		design: null,
	},
	{
		id: 'stats',
		name: 'How common anxiety is',
		references: [
			reference('Anxiety behind everyday complaints', 'Journal of Practice', 2016, '18 (5): 29–37'),
			link,
			`${classification}. Accessed 11.05.2020`,
		],
		design: null,
	},
	{
		id: 'cards',
		name: 'Somatic symptoms',
		references: [
			reference('Somatic symptoms of anxiety', 'Clinical Review', 2018, '1 (6): 81–90'),
			reference('Bodily complaints in primary care', 'Family Medicine', 2006, '14 (4): 328–332'),
		],
		design: null,
	},
	{
		id: 'scheme',
		name: 'When tests show nothing',
		references: [
			reference('Somatic symptoms of anxiety', 'Clinical Review', 2018, '1 (6): 81–90'),
			reference('Unexplained complaints across specialties', 'Internal Medicine', 2015, '78 (3): 265–273'),
		],
		design: {
			title: 'Observational survey of patients with unexplained physical complaints',
			items: [
				{ text: 'Cross-sectional survey in 32 outpatient clinics' },
				{ label: 'Aim:', text: 'to find how often specialists see complaints with no organic cause' },
				{ label: 'Patients:', text: '70 085, aged 15–95, seen over one year' },
				{
					text: 'Doctors recorded every complaint that stayed unexplained after a standard workup. The data were grouped by specialty. The study and its numbers are fictional and shown for demonstration only.',
				},
			],
		},
	},
	{
		id: 'criteria',
		name: 'Four key questions',
		references: [reference('Somatic symptoms of anxiety', 'Clinical Review', 2018, '1 (6): 81–90'), classification],
		design: null,
	},
	{
		id: 'benefits',
		name: 'Mind and body',
		references: [
			reference('Anxiety behind everyday complaints', 'Journal of Practice', 2016, '18 (5): 29–37'),
			reference('Treating mind and body together', 'Family Medicine', 2009, '26 (155): 382–384'),
		],
		design: null,
	},
	{
		id: 'study',
		name: 'Study results',
		references: [reference('Anxiety and somatic symptoms over 12 weeks', 'Clinical Trials', 2012, '9 (2): 117–124')],
		design: {
			title: 'Randomised comparative study, 12 weeks',
			items: [
				{ label: 'Aim:', text: 'to compare anxiety and body symptoms before and after a 12-week course' },
				{ label: 'Patients:', text: '2 147 adults with anxiety and physical complaints, aged 18–75' },
				{ label: 'Visits:', text: '4, at weeks 0, 4, 8 and 12' },
				{
					text: 'Doctors rated anxiety on a standard scale, and patients kept a symptom diary. The study and its numbers are fictional and shown for demonstration only.',
				},
			],
		},
	},
	{
		id: 'results',
		name: 'Digestive complaints',
		references: [
			reference('Treating mind and body together', 'Family Medicine', 2009, '26 (155): 382–384'),
			reference('Stress and the gut', 'Gastroenterology Today', 2013, '1 (25): 91–95'),
		],
		design: {
			title: 'Open study in patients with functional digestive complaints',
			items: [
				{ label: 'Aim:', text: 'to see how digestive complaints change during treatment' },
				{ label: 'Patients:', text: '25 adults aged 26–58 with irritable bowel syndrome or functional dyspepsia' },
				{ label: 'Duration:', text: '6 weeks.' },
				{
					text: 'Patients took Loremex 50 mg in the evening during the first week, then 2 × 50 mg a day. Complaints were recorded before treatment and at the last visit. The study and its numbers are fictional.',
				},
			],
		},
	},
	{
		id: 'dosage',
		name: 'Dosing',
		references: [
			reference('Anxiety behind everyday complaints', 'Journal of Practice', 2016, '18 (5): 29–37'),
			reference('Somatic symptoms of anxiety', 'Clinical Review', 2018, '1 (6): 81–90'),
		],
		design: null,
	},
];

export const instruction = {
	title: 'Short product information',
	items: [
		{
			label: 'Loremex® 50 mg:',
			text: 'film-coated tablets with 50 mg of ipsamide.',
		},
		{ label: 'Indications:', text: 'anxiety disorders, including anxiety with physical symptoms.' },
		{ label: 'Dosage:', text: '50–150 mg a day in 2–3 doses. The doctor sets the length of the course.' },
		{ text: 'This presentation is a portfolio demo. Loremex, IPSUM, the studies, the numbers and the references are fictional.' },
	],
};
