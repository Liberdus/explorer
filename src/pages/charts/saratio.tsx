import { NextPage } from 'next'
import Head from 'next/head'

import { DailySARatioChart } from '../../frontend/charts'

const SARatioPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>SA Ratio | Liberdus Explorer</title>
        <meta
          name="description"
          content="View the daily standby-to-active node ratio on the Liberdus Network"
        />
      </Head>
      <DailySARatioChart />
    </>
  )
}

export default SARatioPage
