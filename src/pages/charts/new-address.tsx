import React from 'react'
import { NextPage } from 'next'
import Head from 'next/head'

import { DailyNewAddressChart } from '../../frontend/charts'

const DailyNewAddressesPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Daily New Addresses | Liberdus Explorer</title>
        <meta
          name="description"
          content="View the number of new addresses created each day on the Liberdus Network"
        />
      </Head>
      <DailyNewAddressChart mode="daily" />
    </>
  )
}

export default DailyNewAddressesPage
