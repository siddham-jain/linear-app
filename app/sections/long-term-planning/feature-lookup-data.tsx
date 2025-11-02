import { type FeatureLookupProps } from '@/components/landing/bento-grid/components/bento-grid-feature-lookup-card'
import { TabHeaders } from './components/wide-card/tab-header'

export const longTermFeatureLookup: FeatureLookupProps[] = [
	{
		id: 'long-term-feature-1',
		title: 'Initiatives',
		description: 'Coordinate strategic product efforts.',
		icon: <img src="/landing-assets/initiative.svg" alt="Initiative" />,
	},
	{
		id: 'long-term-feature-2',
		title: 'Cross-team projects',
		description: 'Collaborate across teams and departments.',
		icon: <img src="/landing-assets/cross-team.svg" alt="CrossTerm" />,
	},
	{
		id: 'long-term-feature-3',
		title: 'Milestones',
		description: 'Break projects down into concrete phases.',
		icon: <img src="/landing-assets/milestone.svg" alt="Milestone" />,
	},
	{
		id: 'long-term-feature-4',
		title: 'Progress insights',
		description: 'Track scope, velocity, and progress over time.',
		icon: <img src="/landing-assets/insight.svg" alt="Insight" />,
	},
]

export const tabHeaders: TabHeaders[] = [
	{
		id: 'tab-header-1',
		title: 'Collaborative documents',
	},
	{
		id: 'tab-header-2',
		title: 'Inline comments',
	},
	{
		id: 'tab-header-3',
		title: 'Text-to-issue commands',
	},
]
