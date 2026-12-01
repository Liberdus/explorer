import React from 'react'

import { ContentLayout, DailyStatsChart } from '../../../components'

import styles from './DailyNewAddressChart.module.scss'
import { useStats } from '../../../api'
import {
  convertDailyAccountStatsToSeriesData,
  DataPoint,
  NewAddressChartData,
} from '../../../utils/transformChartData'
import { breadcrumbsList } from '../../../types/routes'

export type AddressChartMode = 'daily' | 'total'

interface DailyNewAddressChartProps {
  mode?: AddressChartMode
}

export const DailyNewAddressChart: React.FC<DailyNewAddressChartProps> = ({ mode = 'total' }) => {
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
    newAddress: true,
    cumulative: isCumulative,
  })

  // Tooltip formatter for new addresses
  const tooltipFormatter = (
    timestamp: number,
    point: any,
    Highcharts: typeof import('highcharts')
  ): string => {
    const xDate = new Date(timestamp)
    const xDateString = Highcharts.dateFormat('%A, %B %e, %Y', xDate.getTime())
    const value = point.y || 0
    const pointData = (point.point as DataPoint).newAddressChartData as NewAddressChartData
    const dailyIncrease = pointData?.dailyIncrease || 0

    if (isCumulative) {
      return `<div style="font-family: Inter, sans-serif; font-size: 13px;">
      <div style="font-weight: 600; margin-bottom: 8px; color: #333;">
        ${xDateString}
      </div>
      <div style="margin-bottom: 4px;">
        <span style="color: #666;">Total Distinct Addresses:</span> <span style="font-weight: 600; color: #000;">${Highcharts.numberFormat(
          value,
          0
        )}</span>
      </div>
      <div>
        <span style="color: #666;">Daily Increase:</span> <span style="font-weight: 600; color: #000;">${Highcharts.numberFormat(
          dailyIncrease,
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
        <span style="color: #666;">New Addresses:</span> <span style="font-weight: 600; color: #000;">${Highcharts.numberFormat(
          value,
          0
        )}</span>
      </div>
    </div>`
  }

  const pageTitle = isCumulative ? 'Liberdus Unique Addresses Chart' : 'Daily New Addresses'
  const chartTitle = isCumulative
    ? 'Liberdus Unique Addresses Chart'
    : 'Liberdus Daily New Addresses Chart'
  const yAxisTitle = isCumulative ? 'Liberdus Cumulative Address Growth' : 'New Addresses Per Day'
  const aboutTitle = isCumulative ? 'Liberdus Unique Addresses Chart' : 'Liberdus Daily New Addresses Chart'
  const aboutText = isCumulative
    ? 'The chart shows the total distinct numbers of address on the Liberdus network and the increase in the number of address daily.'
    : 'The chart shows the number of new addresses created on the Liberdus network each day.'

  return (
    <div className={styles.DailyNewAddressChart}>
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
              <h4 className={styles.sectionTitle}>{aboutTitle}</h4>
              <p>{aboutText}</p>
              {highest && (
                <div className={styles.highlight}>
                  <div className={styles.highlightIcon}>📍</div>
                  <div className={styles.highlightContent}>
                    <div className={styles.highlightLabel}>HIGHLIGHT</div>
                    <div className={styles.highlightText}>
                      Highest increase of <strong>{highest.value.toLocaleString()}</strong> new addresses was
                      recorded on{' '}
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
                      Lowest increase of <strong>{lowest.value.toLocaleString()}</strong> new addresses was
                      recorded on{' '}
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
