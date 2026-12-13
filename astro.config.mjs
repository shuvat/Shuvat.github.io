// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://shuvat.github.io',
	integrations: [
		starlight({
			title: 'Shuvat · CS Study Hub',
			description:
				'Course summaries, study aids and Claude skills for Computer Science students.',
			favicon: '/favicon.svg',
			customCss: ['./src/styles/custom.css'],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Shuvat' },
				// Add your LinkedIn here, for example:
				// { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-name/' },
			],
			// Every folder under src/content/docs/<directory> becomes a sidebar section automatically.
			sidebar: [
				{
					label: 'Course Summaries',
					items: [{ autogenerate: { directory: 'courses', collapsed: true } }],
				},
				{
					label: 'Claude Skills',
					items: [{ autogenerate: { directory: 'claude-skills' } }],
				},
			],
		}),
	],
});
