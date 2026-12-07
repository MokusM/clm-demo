export const start = {
	prompt: 'Choose a patient profile:',
	choices: ['Anxious', 'Somatic'],
	code: 'LRM-IP-0000000',
};

export const stats = {
	title: 'Anxiety often hides behind everyday complaints',
	card: {
		accent: 'Often overlooked',
		text: 'patients come with pain, poor sleep or fatigue, not with worry',
	},
	chart: 'Prevalence in the general population, 2017',
	bars: [
		{ label: 'Anxiety disorders', value: 3.8, tone: 'grey', length: 702, top: 1084 },
		{ label: 'Depression', value: 3.4, tone: 'mint', length: 521, top: 1214 },
		{ label: 'Bipolar disorder', value: 0.6, tone: 'blue', length: 261, top: 1343 },
	],
	grid: [1125, 1214, 1304, 1388, 1473, 1564, 1654, 1745, 1831],
	tab: 'Types of anxiety disorders',
	popup: {
		title: 'Anxiety disorders',
		heading: 'Anxiety takes many forms, and each one needs its own approach',
		columns: [
			[
				{ strong: 'Generalized', text: 'anxiety disorder' },
				{ strong: 'Social', text: 'anxiety disorder' },
				{ strong: 'Mixed anxiety', text: 'and depressive disorder' },
			],
			[
				{ strong: 'Panic', text: 'disorder' },
				{ strong: 'Phobic', text: 'anxiety disorders' },
				{ text: 'Specific', strong: 'phobias', after: true },
				{ strong: 'Agoraphobia' },
			],
		],
	},
};

export const cards = {
	title: 'Patients rarely say “I’m anxious”. They describe what hurts',
	headline: 'Somatic',
	subtitle: 'signs that may point to anxiety',
	organs: [
		{
			label: 'Digestive tract',
			image: 'stomach',
			icon: { x: 134.5, y: 12.4, width: 113.8 },
			shadow: { x: 164.2, y: 105.8, width: 99.8, height: 60 },
			items: ['Stomach ache', 'Nausea', 'Bloating', 'Heartburn', 'Loose stools', 'Constipation', 'Poor appetite'],
		},
		{
			label: 'Heart and vessels',
			image: 'heart',
			icon: { x: 141.4, y: 0.1, width: 122.1 },
			shadow: { x: 151.2, y: 112.8, width: 99.8, height: 60 },
			items: ['Palpitations', 'Fast heartbeat', 'Chest tightness', 'Short of breath', 'Pressure swings'],
		},
		{
			label: 'Nervous system',
			image: 'head',
			icon: { x: 158.6, y: 8.5, width: 115.3 },
			shadow: { x: 154, y: 42.8, width: 124.3, height: 134.6 },
			items: ['Headache', 'Dizziness', 'Tingling', 'Poor sleep'],
		},
		{
			label: 'Urinary system',
			image: 'kidneys',
			icon: { x: 137.1, y: 18.3, width: 153.9 },
			shadow: { x: 150, y: 70, width: 110, height: 90 },
			items: ['Frequent urge', 'Night-time trips', 'Pelvic discomfort', 'Lower back ache', 'Urgency'],
		},
	],
	lefts: [70, 535, 1001, 1466],
};

export const scheme = {
	title: 'When tests show nothing',
	lead: {
		text: 'Several specialists later, every test is normal, yet',
		strong: 'the complaints remain',
	},
	verdict: {
		text: 'The cause may be',
		strong: 'anxiety, not the organ',
	},
	definition: {
		strong: 'Functional somatic symptoms (FSS)',
		text: '– physical complaints such as pain, palpitations or an upset stomach with no organic cause found on examination. They are often driven by anxiety.',
	},
	tab: 'How often it happens',
	popup: {
		title: 'How often it happens',
		heading: 'Patients with unexplained complaints',
		caption: 'Patients, %',
		ticks: [25, 20, 15, 10, 5, 0],
		columns: [
			{ x: 86, value: 9.4, tone: 'grey' },
			{ x: 240, value: 12.6, tone: 'mint' },
			{ x: 395, value: 9.2, tone: 'blue' },
			{ x: 567, value: 20.5, tone: 'violet' },
		],
		info: ['Survey in 32 outpatient clinics', '70 085 patients aged 15–95'],
		legend: [
			{ tone: 'grey', text: 'General practice' },
			{ tone: 'mint', text: 'Cardiology' },
			{ tone: 'blue', text: 'Gastroenterology' },
			{ tone: 'violet', text: 'Neurology' },
		],
	},
};

export const criteria = {
	title: 'Four questions to ask before ordering one more test',
	cards: [
		{
			image: 'brain',
			parts: [
				{ text: 'Does the patient worry on most days, and find it hard to stop, about' },
				{ text: 'health, work, family or money?', bold: true },
			],
		},
		{
			image: 'puzzle',
			parts: [{ text: 'Do the complaints change over time or' }, { text: 'move from one organ to another?', bold: true }],
		},
		{
			image: 'shards',
			parts: [
				{ text: 'Six months or more', bold: true },
				{ text: 'of tension, fatigue, irritability or poor sleep (with or without pain)?' },
			],
		},
		{
			image: 'microscope',
			parts: [
				{ text: 'Have' },
				{ text: 'tests', bold: true },
				{ text: 'and examinations' },
				{ text: 'found no organic cause?', bold: true },
			],
		},
	],
	tab: 'Diagnostic codes',
	popup: {
		title: 'LM-10 codes',
		heading: 'Codes for unexplained symptoms',
		codes: [
			{ code: 'LM-03', text: 'Generalized anxiety disorder' },
			{ code: 'LM-04', text: 'Mixed anxiety and depressive disorder' },
			{ code: 'LM-08', text: 'Somatoform autonomic dysfunction' },
			{ code: 'LM-09', text: 'Other specified anxiety disorders' },
		],
	},
};

export const benefits = {
	title: 'Loremex works on both the mind and the body –',
	subtitle: { text: 'one active ingredient that eases worry and its physical signs', strong: 'from the first weeks' },
	effects: [
		{ strong: 'Calms anxiety and tension', text: 'without dulling the mind', sup: 1 },
		{ strong: 'Relieves body symptoms', text: 'from the stomach to the heart', sup: 2 },
	],
	points: [
		{ strong: 'Well tolerated –', text: 'suitable for long courses', sup: 1 },
		{ strong: 'Flexible dosing', text: 'from 50 to 150 mg a day', sup: 2 },
		{ strong: 'Clear head', text: 'no daytime sleepiness', sup: 2 },
	],
};

export const study = {
	title: 'Study results: both anxiety and body symptoms went down',
	tabs: ['Anxiety', 'Body symptoms'],
	scale: 'Symptom scale*',
	legend: [
		{ tone: 'mint', text: 'Before' },
		{ tone: 'blue', text: 'After' },
	],
	caption: '% of patients',
	charts: [
		{
			title: 'Patients with each symptom',
			ticks: [90, 80, 70, 60, 50, 40, 30, 20, 10, 0],
			start: 65,
			spacing: 172.3,
			values: true,
			icon: 'down',
			groups: [
				{ label: 'Worry', values: [82, 58] },
				{ label: 'Tension', values: [75, 43] },
				{ label: 'Restless-\nness', values: [71, 46] },
				{ label: 'Poor sleep', values: [66, 39] },
				{ label: 'Fatigue', values: [60, 37] },
				{ label: 'Palpi-\ntations', values: [54, 22] },
				{ label: 'Stomach\nupset', values: [49, 27] },
				{ label: 'Headache', values: [38, 24] },
				{ label: 'Dizziness', values: [17, 8] },
				{ label: 'Irrita-\nbility', values: [50, 26] },
			],
			summary: [[{ text: 'Every symptom became less common' }, { text: 'after the course of treatment', bold: true }]],
		},
		{
			title: 'Score distribution',
			ticks: [40, 35, 30, 25, 20, 15, 10, 5, 0],
			start: 160.8,
			spacing: 221.7,
			values: false,
			icon: 'growth',
			groups: [
				{ label: '0–4\npoints', values: [2.5, 6] },
				{ label: '5–9\npoints', values: [4, 14] },
				{ label: '10–14\npoints', values: [16, 27] },
				{ label: '15–19\npoints', values: [38, 29] },
				{ label: '20–24\npoints', values: [34, 17] },
				{ label: '25–29\npoints', values: [5, 2.5] },
				{ label: '30 and\nmore', values: [1, 1] },
			],
			summary: [
				[{ text: '87% of patients', bold: true }, { text: 'moved to a lower score band' }, { text: 'by week 12', bold: true }],
				[{ text: '56.4% of patients', bold: true }, { text: 'finished the study' }, { text: 'below 10 points', bold: true }],
			],
		},
	],
};

export const results = {
	title: 'Loremex and digestive complaints',
	lead: {
		text: 'When stress shows up in the gut, Loremex helps with the whole picture:',
		strong: 'stomach ache, bloating, nausea, heartburn, irregular stools, poor appetite and the worry behind them.',
	},
	tab: 'Studied in',
	effects: [{ strong: 'Irritable bowel\nsyndrome' }, { text: 'Functional', strong: 'dyspepsia\n(indigestion)' }],
	button: 'See how the complaints changed in the study',
	popup: {
		title: 'Digestive complaints in the study',
		heading: 'Share of patients with each complaint before and after treatment',
		caption: 'Patients, %',
		ticks: [90, 80, 70, 60, 50, 40, 30, 20, 10, 0],
		columns: [
			{ x: 149.7, value: 76, tone: 'grey' },
			{ x: 297.7, value: 52, tone: 'mint' },
			{ x: 452.7, value: 70, tone: 'blue' },
			{ x: 789.7, value: 43, tone: 'grey' },
			{ x: 937.7, value: 19, tone: 'mint' },
			{ x: 1092.7, value: 37, tone: 'blue' },
		],
		labels: [
			{ x: 338.7, text: 'Before' },
			{ x: 978.7, text: 'After' },
		],
		legend: [
			{ tone: 'grey', text: 'Abdominal pain' },
			{ tone: 'mint', text: 'Bloating' },
			{ tone: 'blue', text: 'Nausea' },
		],
	},
};

export const dosage = {
	title: 'Simple, flexible dosing:',
	dose: { value: '50–150 mg', text: 'a day, split into 3 doses' },
	tab: 'What patients notice on Loremex 150 mg',
	effects: ['Calmer nerves', 'Less physical pain', 'Brighter mood', 'Clearer thinking', 'Inner calm', 'Better focus'],
	pack: {
		name: 'Ipsamide',
		dose: '50 mg',
		route: 'Film-coated tablets',
		notes: ['For oral use. Read the leaflet', 'Registration № LR/0000/00/00'],
		count: '30 tablets',
	},
};
