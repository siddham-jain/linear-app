import type { FC, ReactNode } from 'react'
import styles from '../styles.module.css'

const FeatureList: FC = () => {
	return (
		<div className={styles.feature__list}>
			<FeatureCard title='SSO, SAML, SCIM'>
				<img src="/landing-assets/secure.svg" alt="Secure" />
			</FeatureCard>
			<FeatureCard title='SOC 2 Compliant'>
				<img src="/landing-assets/complaints.svg" alt="Complaints" />
			</FeatureCard>
			<FeatureCard title='Multi-region support'>
				<img src="/landing-assets/support.svg" alt="Support" />
			</FeatureCard>
			<FeatureCard title='Advanced admin controls'>
				<img src="/landing-assets/control.svg" alt="Control" />
			</FeatureCard>
		</div>
	)
}

type Props = {
	children: ReactNode
	title: string
}

const FeatureCard: FC<Props> = ({ title, children }) => {
	return (
		<div className={styles.feature__card}>
			{children}
			<span className={styles.feature__card__title}> {title} </span>
		</div>
	)
}

export default FeatureList
