// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'fundamentos-fisicos',
	parts: [
		{ label: { es: 'Herramientas', en: 'Tools' }, topics: [1] },
		{ label: { es: 'Electricidad', en: 'Electricity' }, topics: [2, 3, 4, 5] },
		{ label: { es: 'Circuitos de corriente continua', en: 'Direct current circuits' }, topics: [6, 7, 8, 9] },
		{ label: { es: 'Magnetismo', en: 'Magnetism' }, topics: [10, 11, 12, 13] },
		{ label: { es: 'Circuitos que cambian con el tiempo', en: 'Circuits that change over time' }, topics: [14, 15, 16, 17] },
		{ label: { es: 'Ondas y luz', en: 'Waves and light' }, topics: [18, 19, 20, 21] },
		{ label: { es: 'Semiconductores', en: 'Semiconductors' }, topics: [22, 23, 24, 25] },
	],
	physics: true,
	calculator: true,
	exerciseTypes: { matematica: '@computer-science-practice/toolkit/components/exercises/MathAnswer.astro' },
	sectionNames: { tablas: { es: 'Constantes y unidades', en: 'Constants and units' } },
	name: { es: 'Fundamentos Físicos de la Informática', en: 'Physics for Computing' },
	starlight: {
		customCss: [
			'./src/styles/fundamentos-fisicos.css',
		],
	},
	description: {
		es: 'La física que hay dentro de un ordenador: electricidad, circuitos, magnetismo, ondas y luz, y semiconductores, con ejercicios que se corrigen al momento.',
		en: 'The physics inside a computer: electricity, circuits, magnetism, waves and light, and semiconductors, with exercises that are checked instantly.',
	},
});
