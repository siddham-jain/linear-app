import React, { FC } from 'react'
import styles from './styles.module.css'
import IllustrateAnimate from '@/components/landing/illustrate-animate'

const Sidebar: FC = () => {
	return (
		<div className={styles.sidebar}>
			<div className={styles.top__container}>
				<IllustrateAnimate
					delay={2.9}
					// duration={3.5}
					className={styles.dot__container}>
					<div />
					<div />
					<div />
				</IllustrateAnimate>
				<IllustrateAnimate
					delay={2.7}
					// duration={3.55}
					className={styles.illustrate__animate}>
					<img src="/landing-assets/sidebar-controls.svg" alt="SidebarControls" />
				</IllustrateAnimate>
			</div>

			<div className={styles.sidebar__header__container}>
				<IllustrateAnimate
					delay={2.5}
					// duration={3}
					className={styles.illustrate__animate}>
					<img src="/landing-assets/sidebar-logo.svg" alt="SidebarLogo" />
				</IllustrateAnimate>
				<IllustrateAnimate
					// duration={3.6}
					delay={2.3}
					className={styles.illustrate__animate}>
					<img src="/landing-assets/sidebar-edit.svg" alt="SidebarEdit" />
				</IllustrateAnimate>
			</div>

			<div className={styles.sidebar__dropdown__outter__container}>
				<IllustrateAnimate
					delay={2.1}
					// duration={3}
					className={styles.illustrate__animate}>
					<img src="/landing-assets/inbox-my-issue.svg" alt="InboxMyIssue" />
				</IllustrateAnimate>
				<IllustrateAnimate
					delay={1.9}
					// duration={2.8}
					className={styles.illustrate__animate}>
					<img src="/landing-assets/workspace.svg" alt="Workspace" />
				</IllustrateAnimate>
				<IllustrateAnimate
					delay={1.7}
					// duration={2.6}
					className={styles.illustrate__animate}>
					<img src="/landing-assets/favourite.svg" alt="Favourite" />
				</IllustrateAnimate>
				<IllustrateAnimate
					delay={1.5}
					// duration={2.4}
					className={styles.illustrate__animate}>
					<img src="/landing-assets/your-team.svg" alt="Yourspace" />
				</IllustrateAnimate>
				<IllustrateAnimate
					delay={1.3}
					// duration={2.2}
					className={styles.illustrate__animate}>
					<img src="/landing-assets/other-teams.svg" alt="OtherTeams" />
				</IllustrateAnimate>
			</div>
		</div>
	)
}

export default Sidebar
