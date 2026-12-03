import { NextPage } from 'next'
import Head from 'next/head'

import { DailyNetworkUtilizationChart } from '../../frontend/charts'

const NetworkUtilizationPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Network Utilization | Liberdus Explorer</title>
        <meta
          name="description"
          content="View daily network utilization as a percentage of theoretical max txs capacity on the Liberdus Network"
        />
      </Head>
      <DailyNetworkUtilizationChart />
    </>
  )
}

export default NetworkUtilizationPage
