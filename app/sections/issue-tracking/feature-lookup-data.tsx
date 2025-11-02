import { type FeatureLookupProps } from '@/components/landing/bento-grid/components/bento-grid-feature-lookup-card'
export const issueTrackingFeatureLookup: FeatureLookupProps[] = [
	{
		id: 'issue-tracking-feature-1',
		title: 'Tailored workflows',
		description: 'Track progress across custom issue flows for your team.',
		icon: <img src="/landing-assets/workflow.svg" alt="WorkFlow" />,
	},
	{
		id: 'issue-tracking-feature-2',
		title: 'Custom views',
		description: 'Switch between list and board. Group issues with swimlanes.',
		icon: <img src="/landing-assets/views.svg" alt="Views" />,
	},
	{
		id: 'issue-tracking-feature-3',
		title: 'Filters',
		description: 'Refine issue lists down to what’s most relevant to you.',
		icon: <img src="/landing-assets/filter.svg" alt="Filter" />,
	},
	{
		id: 'issue-tracking-feature-4',
		title: 'SLAs',
		description: 'Automatically apply deadlines to time-sensitive tasks.',
		icon: <img src="/landing-assets/sla.svg" alt="Sla" />,
	},
]
