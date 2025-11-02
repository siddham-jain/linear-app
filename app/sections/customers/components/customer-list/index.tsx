'use client'

import { useEffect, useState, type FC } from 'react'
import GridCell from './grid-cell'
import styles from './styles.module.css'

const CustomerList: FC = () => {
	const [layer, setLayer] = useState<number>(1)

	useEffect(() => {
		const changeLayer = () => setLayer((prev) => (prev % 3) + 1)
		const interval = setInterval(changeLayer, 3000)

		return () => clearInterval(interval)
	}, [])

	return (
		<div className={styles.customer__grid}>
			<div className={styles.logo__grid}>
				<GridCell
					layer={layer}
					icon1={<img src="/landing-assets/logo-1.svg" alt="Logo1" />}
					icon2={<img src="/landing-assets/logo-2.svg" alt="Logo2" />}
					icon3={<img src="/landing-assets/logo-3.svg" alt="Logo3" />}
				/>
				<GridCell
					layer={layer}
					icon1={<img src="/landing-assets/logo-4.svg" alt="Logo4" />}
					icon2={<img src="/landing-assets/logo-5.svg" alt="Logo5" />}
					icon3={<img src="/landing-assets/logo-6.svg" alt="Logo6" />}
				/>
				<GridCell
					layer={layer}
					icon1={<img src="/landing-assets/logo-7.svg" alt="Logo7" />}
					icon2={<img src="/landing-assets/logo-8.svg" alt="Logo8" />}
					icon3={<img src="/landing-assets/logo-9.svg" alt="Logo9" />}
				/>
				<GridCell
					layer={layer}
					icon1={<img src="/landing-assets/logo-10.svg" alt="Logo10" />}
					icon2={<img src="/landing-assets/logo-11.svg" alt="Logo11" />}
					icon3={<img src="/landing-assets/logo-12.svg" alt="Logo12" />}
				/>
				<GridCell
					layer={layer}
					icon1={<img src="/landing-assets/logo-13.svg" alt="Logo13" />}
					icon2={<img src="/landing-assets/logo-14.svg" alt="Logo14" />}
					icon3={<img src="/landing-assets/logo-15.svg" alt="Logo15" />}
				/>
				<GridCell
					layer={layer}
					icon1={<img src="/landing-assets/logo-16.svg" alt="Logo16" />}
					icon2={<img src="/landing-assets/logo-17.svg" alt="Logo17" />}
					icon3={<img src="/landing-assets/logo-18.svg" alt="Logo18" />}
				/>
			</div>
		</div>
	)
}

export default CustomerList
