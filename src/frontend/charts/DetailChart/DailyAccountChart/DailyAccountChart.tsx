import React from 'react'

import { ContentLayout, DailyStatsChart } from '../../../components'
import styles from './DailyAccountChart.module.scss'
import { useStats } from '../../../api'
import {
  convertDailyAccountStatsToSeriesData,
  DataPoint,
  AccountChartData,
} from '../../../utils/transformChartData'
import { breadcrumbsList } from '../../../types/routes'

export type AccountChartMode = 'daily' | 'total'

interface DailyAccountChartProps {
  mode?: AccountChartMode
}

export const DailyAccountChart: React.FC<DailyAccountChartProps> = ({ mode = 'total' }) => {
  const height = 600
  const isCumulative = mode === 'total'

  const breadcrumbs = [breadcrumbsList.chart]

  const accountResponseType = 'array'

  const { dailyAccountStats, loading } = useStats({
    accountResponseType,
    allDailyAccountReport: true,
  })

  const {
    seriesData,
    highLight: { highest, lowest },
  } = convertDailyAccountStatsToSeriesData(dailyAccountStats, accountResponseType, {
    newAccount: true,
    cumulative: isCumulative,
  })

  // Tooltip formatter for accounts
  const tooltipFormatter = (
    timestamp: number,
    point: any,
    Highcharts: typeof import('highcharts')
  ): string => {
    const xDate = new Date(timestamp)
    const xDateString = Highcharts.dateFormat('%A, %B %e, %Y', xDate.getTime())
    const value = point.y || 0

    const pointData = (point.point as DataPoint)?.accountChartData as AccountChartData
    const newUsers = pointData?.newUsers || 0

    if (isCumulative) {
      return `<div style="font-family: Inter, sans-serif; font-size: 13px;">
      <div style="font-weight: 600; margin-bottom: 8px; color: #333;">
        ${xDateString}
      </div>
      <div style="margin-bottom: 4px;">
        <span style="color: #666;">Total Accounts:</span> <span style="font-weight: 600; color: #000;">${Highcharts.numberFormat(
          value,
          0
        )}</span>
      </div>
      <div>
        <span style="color: #666;">New Users:</span> <span style="font-weight: 600; color: #000;">${Highcharts.numberFormat(
          newUsers,
          0
        )}</span>
      </div>
    </div>`
    }

    return `<div style="font-family: Inter, sans-serif; font-size: 13px;">
      <div style="font-weight: 600; margin-bottom: 8px; color: #333;">
        ${xDateString}
      </div>
      <div>
        <span style="color: #666;">New Accounts:</span> <span style="font-weight: 600; color: #000;">${Highcharts.numberFormat(
          value,
          0
        )}</span>
      </div>
    </div>`
  }

  const pageTitle = isCumulative ? 'Liberdus Accounts' : 'Daily New Accounts'
  const chartTitle = isCumulative ? 'Liberdus Accounts' : 'Liberdus Daily New Accounts'
  const yAxisTitle = isCumulative ? 'Accounts' : 'New Accounts Per Day'
  const aboutText = isCumulative
    ? 'The Liberdus Accounts chart shows the cumulative number of user accounts that created in the network.'
    : 'The Liberdus Daily New Accounts chart shows the number of new user accounts created each day.'

  return (
    <div className={styles.DailyAccountChart}>
      <ContentLayout title={pageTitle} breadcrumbItems={breadcrumbs} showBackButton>
        <div className={styles.chartContainer}>
          <div className={styles.chartWrapper}>
            {loading ? (
              <div className={styles.loading}>Loading...</div>
            ) : (
              <DailyStatsChart
                title={chartTitle}
                subTitle=""
                height={height}
                data={seriesData}
                yAxisTitle={yAxisTitle}
                tooltipFormatter={tooltipFormatter}
              />
            )}
          </div>
          <div className={styles.infoPanel}>
            <div className={styles.infoPanelHeader}>
              <h3>About</h3>
            </div>
            <div className={styles.infoPanelContent}>
              <p>{aboutText}</p>
              {highest && (
                <div className={styles.highlight}>
                  <div className={styles.highlightIcon}>📍</div>
                  <div className={styles.highlightContent}>
                    <div className={styles.highlightLabel}>HIGHLIGHT</div>
                    <div className={styles.highlightText}>
                      Highest number of new users <strong>{highest.value.toLocaleString()}</strong> on{' '}
                      {new Date(highest.timestamp).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                </div>
              )}
              {lowest && lowest.value !== Infinity && (
                <div className={styles.highlight}>
                  <div className={styles.highlightIcon}>📍</div>
                  <div className={styles.highlightContent}>
                    <div className={styles.highlightLabel}>HIGHLIGHT</div>
                    <div className={styles.highlightText}>
                      Lowest number of new users <strong>{lowest.value.toLocaleString()}</strong> on{' '}
                      {new Date(lowest.timestamp).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </ContentLayout>
    </div>
  )
}
