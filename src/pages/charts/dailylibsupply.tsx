import { NextPage } from 'next'
import Head from 'next/head'

import { DailySupplyGrowthChart } from '../../frontend/charts'

const DailyLIBSupplyPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Daily LIB Supply | Liberdus Explorer</title>
        <meta
          name="description"
          content="View the daily net LIB supply change from minted LIB, node rewards, transaction fees and burnt fees on the Liberdus Network"
        />
      </Head>
      <DailySupplyGrowthChart mode="daily" />
    </>
  )
}

export default DailyLIBSupplyPage
