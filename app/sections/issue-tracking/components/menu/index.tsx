import { type FC } from 'react'
import styles from './styles.module.css'

const Menu: FC = () => {
	return (
		<div className={styles.menu}>
			<div className={styles.menu__item}>
				<img src="/landing-assets/accept.svg" alt="Accept" />
				<span className={styles.menu__item__text}> Accept </span>
			</div>

			<div className={styles.menu__item}>
				<img src="/landing-assets/copy.svg" alt="Copy" />
				<span className={styles.menu__item__text}> Mark as duplicate </span>
			</div>

			<div className={styles.menu__item}>
				<img src="/landing-assets/decline.svg" alt="Decline" />
				<span className={styles.menu__item__text}> Decline </span>
			</div>
		</div>
	)
}

export default Menu
