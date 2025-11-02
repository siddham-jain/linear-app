import { ReactNode, type FC } from 'react'
import styles from './styles.module.css'
const updateCards: UpdateCardProps[] = [
	{
		id: 'update-card-1',
		badge: <img src="/landing-assets/off-track.svg" alt="OffTrack" />,
		badgeTitle: 'Off track',
		title: 'Unexpected roadblocks forced us to take a different…',
		time: 'Oct 27',
	},
	{
		id: 'update-card-2',
		badge: <img src="/landing-assets/at-risk.svg" alt="AtRisk" />,
		badgeTitle: 'At risk',
		title: 'Progress slowed down last week because…',
		time: 'Oct 27',
	},
	{
		id: 'update-card-3',
		badge: <img src="/landing-assets/electric.svg" alt="Electric" />,
		badgeTitle: 'On track',
		title: 'We are ready to launch next Thursday',
		time: 'Sep 8',
	},
]

const SecondCard: FC = () => {
	return (
		<div className={styles.project__update__card}>
			<div className={styles.inner__container}>
				{updateCards.map((updateCard) => (
					<UpdateCard key={updateCard.id} {...updateCard} />
				))}
			</div>
		</div>
	)
}

type UpdateCardProps = {
	id: string
	badge: ReactNode
	badgeTitle: string
	title: string
	time: string
}

const UpdateCard: FC<UpdateCardProps> = ({
	badge,
	badgeTitle,
	title,
	time,
}) => {
	return (
		<div className={styles.update__card}>
			<div className={styles.inner__container}>
				<div className={styles.badge__container}>
					{badge}
					<span> {badgeTitle} </span>
				</div>
				<span className={styles.update__text}>{title}</span>
				<span className={styles.update__time}> {time} </span>
			</div>
		</div>
	)
}

export default SecondCard
