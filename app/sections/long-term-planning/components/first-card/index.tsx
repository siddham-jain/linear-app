import { type FC } from 'react'
import styles from './styles.module.css'
import Image from 'next/image'
const FirstCard: FC = () => {
	return (
		<div className={styles.project__overview__card}>
			<div className={styles.outter__container}>
				<div className={styles.inner__container}>
					<h4 className={styles.heading}> Project Overview </h4>

					<dl className={styles.definition__list}>
						<div className={styles.list__item__container}>
							<dt className={styles.list__label}> Properties </dt>
							<dd className={styles.list__data}>
								<div className={styles.first__data__row}>
									<div className={styles.item}>
										<img src="/landing-assets/progress.svg" alt="Progress" />
										<span className={styles.item__text}> In Progress </span>
									</div>

									<div className={styles.item}>
										<img src="/landing-assets/person.svg" alt="Person" />
										<span className={styles.item__text}> ENG </span>
									</div>

									<div className={styles.item}>
										<div className={styles.item__group}>
											<div className={styles.profile}>
												<Image
													src='/user-4.jpg'
													alt=''
													width={18}
													height={18}
												/>
											</div>

											<div className={styles.profile}>
												<Image
													src='/user-5.png'
													alt=''
													width={18}
													height={18}
												/>
											</div>

											<div className={styles.profile}>
												<Image
													src='/user-6.jpg'
													alt=''
													width={18}
													height={18}
												/>
											</div>

											<div className={styles.profile}>
												<Image
													src='/user-7.jpg'
													alt=''
													width={18}
													height={18}
												/>
											</div>
										</div>
									</div>
								</div>
							</dd>
						</div>

						<div className={styles.list__item__container}>
							<dt className={styles.list__label}> Docs & links </dt>
							<dd>
								<div className={styles.first__data__row}>
									<div className={styles.data__button}>
										<img src="/landing-assets/figma.svg" alt="Figma" />

										<span className={styles.item__text}> Exploration </span>
									</div>

									<div className={styles.data__button}>
										<img src="/landing-assets/funnal.svg" alt="Funnal" />

										<span className={styles.item__text}> User interviews </span>
									</div>
								</div>
							</dd>
						</div>

						<div className={styles.list__item__container}>
							<dt className={styles.list__label}> Milestones </dt>
							<dd className={styles.list__data}>
								<div className={styles.list__data__rows}>
									<div className={styles.list__item__row}>
										<img src="/landing-assets/blue-diamond.svg" alt="BlueDiamond" />
										<span className={styles.item__text}>
											Design Review
											<span className={styles.inner}> 100%</span>
										</span>
									</div>

									<div className={styles.list__item__row}>
										<img src="/landing-assets/blue-diamond.svg" alt="BlueDiamond" />
										<span className={styles.item__text}>
											Internal Alpha
											<span className={styles.inner}>100% of 10</span>
										</span>
									</div>

									<div className={styles.list__item__row}>
										<img src="/landing-assets/yellow-diamond.svg" alt="YellowDiamond" />
										<span className={styles.item__text}>
											GA
											<span className={styles.inner}> 25% of 53</span>
										</span>
									</div>
								</div>
							</dd>
						</div>
					</dl>
				</div>
			</div>
		</div>
	)
}

export default FirstCard
