import { NextPage } from 'next'
import Head from 'next/head'

import { DailyTransactionChart } from '../../frontend/charts'

const TotalTransactionsPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Total Transactions | Liberdus Explorer</title>
        <meta
          name="description"
          content="View cumulative transaction growth over time on the Liberdus Network"
        />
      </Head>
      <DailyTransactionChart mode="total" />
    </>
  )
}

export default TotalTransactionsPage
