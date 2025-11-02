import { type FC } from 'react'
import SectionHeading from '@/components/landing/sectionHeading'
import DefinitionList from './components/definitionList'
import FeatureList from './components/featureList'
import { foundationList } from '@/lib/landing-constants'
import styles from './styles.module.css'
import LayoutWrapper from '@/components/landing/layout-wrapper'

const Foundation: FC = () => {
	return (
		<section className={styles.foundation}>
			<LayoutWrapper>
				<div className={styles.inner__container}>
					<div className={styles.heading__container}>
						<SectionHeading
							badgeText='Under the hood'
							heading='Built on strong foundations'
						/>

						<p>
							{' '}
							Linear is so simple to use, it’s easy to overlook the wealth of
							complex technologies packed under the hood that keep Linear
							robust, safe, and blazing fast.{' '}
						</p>
					</div>

					<div className={styles.list__container}>
						<div className={styles.seperator} />

						<DefinitionList data={foundationList} />
					</div>

					<div className={styles.feature__list__container}>
						<div className={styles.seperator} />
						<FeatureList />
					</div>
				</div>

				<div className={styles.under__the__hood}>
					<img src="/landing-assets/underToHood.svg" alt="UnderTheHood" />
				</div>
			</LayoutWrapper>
		</section>
	)
}

export default Foundation
