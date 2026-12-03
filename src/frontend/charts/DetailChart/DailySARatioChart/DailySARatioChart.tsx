import React from 'react'

import { ContentLayout, DailyStatsChart } from '../../../components'

import styles from './DailySARatioChart.module.scss'
import { useStats } from '../../../api'
import {
  convertDailyNetworkStatsToSeriesData,
  SARatioChartData,
  DataPoint,
} from '../../../utils/transformChartData'
import { breadcrumbsList } from '../../../types/routes'

export const DailySARatioChart: React.FC = () => {
  const height = 600

  const breadcrumbs = [breadcrumbsList.chart]

  const networkResponseType = 'array'

  const { dailyNetworkStats, loading } = useStats({
    networkResponseType,
    allDailyNetworkReport: true,
  })

  const {
    seriesData,
    highLight: { highest, lowest, current },
  } = convertDailyNetworkStatsToSeriesData(dailyNetworkStats, networkResponseType, {
    dailySARatio: true,
  })

  const tooltipFormatter = (
    timestamp: number,
    point: any,
    Highcharts: typeof import('highcharts')
  ): string => {
    const xDate = new Date(timestamp)
    const xDateString = Highcharts.dateFormat('%A, %B %e, %Y', xDate.getTime())
    const saRatio = point.y || 0

    const pointData = (point.point as DataPoint)?.saRatioChartData as SARatioChartData
    const standbyNodes = pointData?.standbyNodes || 0
    const activeNodes = pointData?.activeNodes || 0

    return `<div style="font-family: Inter, sans-serif; font-size: 13px;">
      <div style="font-weight: 600; margin-bottom: 8px; color: #333;">
        ${xDateString}
      </div>
      <div style="margin-bottom: 4px;">
        <span style="color: #666;">SA Ratio:</span> <span style="font-weight: 600; color: #000;">${Highcharts.numberFormat(
          saRatio,
          4
        )}</span>
      </div>
      <div style="border-top: 1px solid #eee; padding-top: 6px; margin-top: 6px;">
        <div style="margin-bottom: 2px;">
          <span style="color: #666;">Standby Nodes:</span> <span style="font-weight: 500; color: #000;">${standbyNodes.toLocaleString()}</span>
        </div>
        <div>
          <span style="color: #666;">Active Nodes:</span> <span style="font-weight: 500; color: #000;">${activeNodes.toLocaleString()}</span>
        </div>
      </div>
    </div>`
  }

  return (
    <div className={styles.DailySARatioChart}>
      <ContentLayout title="SA Ratio Chart" breadcrumbItems={breadcrumbs} showBackButton>
        <div className={styles.chartContainer}>
          <div className={styles.chartWrapper}>
            {loading ? (
              <div className={styles.loading}>Loading...</div>
            ) : (
              <DailyStatsChart
                title="SA Ratio Chart"
                subTitle="Daily standby-to-active node ratio on the Liberdus Network"
                height={height}
                data={seriesData}
                yAxisTitle="Standby / Active"
                tooltipFormatter={tooltipFormatter}
              />
            )}
          </div>
          <div className={styles.infoPanel}>
            <div className={styles.infoPanelHeader}>
              <h3>About</h3>
            </div>
            <div className={styles.infoPanelContent}>
              <p>
                The SA Ratio chart shows the daily standby-to-active node ratio. For example, if there are 4
                standby nodes and 64 active nodes, the ratio is 4/64 = 0.0625.
              </p>
              {highest && (
                <div className={styles.highlight}>
                  <div className={styles.highlightIcon}>📍</div>
                  <div className={styles.highlightContent}>
                    <div className={styles.highlightLabel}>HIGHLIGHT</div>
                    <div className={styles.highlightText}>
                      Highest SA ratio of <strong>{highest.value.toFixed(4)}</strong> on{' '}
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
                      Lowest SA ratio of <strong>{lowest.value.toFixed(4)}</strong> on{' '}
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
              {current !== null && current !== undefined && (
                <div className={styles.currentPrice}>
                  <div className={styles.currentPriceLabel}>CURRENT SA RATIO</div>
                  <div className={styles.currentPriceValue}>{Number(current).toFixed(4)}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </ContentLayout>
    </div>
  )
}
