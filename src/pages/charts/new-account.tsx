import { NextPage } from 'next'
import Head from 'next/head'

import { DailyAccountChart } from '../../frontend/charts/DetailChart'

const DailyNewAccountsPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Daily New Accounts | Liberdus Explorer</title>
        <meta
          name="description"
          content="View the number of new user accounts created each day on the Liberdus Network"
        />
      </Head>
      <DailyAccountChart mode="daily" />
    </>
  )
}

export default DailyNewAccountsPage
