import React from 'react'

import { ContentLayout, DailyStatsChart } from '../../../components'

import styles from './DailyNetworkUtilizationChart.module.scss'
import { useStats } from '../../../api'
import {
  convertDailyNetworkUtilizationToSeriesData,
  NetworkUtilizationChartData,
  DataPoint,
} from '../../../utils/transformChartData'
import { breadcrumbsList } from '../../../types/routes'
import { config } from '../../../../config'
import { DailyTransactionStats } from '../../../../stats/dailyTransactionStats'

export const DailyNetworkUtilizationChart: React.FC = () => {
  const height = 600

  const breadcrumbs = [breadcrumbsList.chart]

  const responseType = 'array'

  const { transactionStats, dailyNetworkStats, loading } = useStats({
    transactionResponseType: responseType,
    networkResponseType: responseType,
    allDailyTxsReport: true,
    allDailyNetworkReport: true,
  })

  const {
    seriesData,
    highLight: { highest, lowest, current },
  } = convertDailyNetworkUtilizationToSeriesData(
    transactionStats as DailyTransactionStats[],
    dailyNetworkStats,
    responseType,
    responseType,
    config.numberOfShards
  )

  const tooltipFormatter = (
    timestamp: number,
    point: any,
    Highcharts: typeof import('highcharts')
  ): string => {
    const xDate = new Date(timestamp)
    const xDateString = Highcharts.dateFormat('%A, %B %e, %Y', xDate.getTime())
    const utilization = point.y || 0

    const pointData = (point.point as DataPoint)?.networkUtilizationChartData as NetworkUtilizationChartData
    const transactions24h = pointData?.transactions24h || 0
    const activeNodes = pointData?.activeNodes || 0
    const nodesPerShard = pointData?.nodesPerShard || 0
    const maxTx24h = pointData?.maxTx24h || 0

    return `<div style="font-family: Inter, sans-serif; font-size: 13px;">
      <div style="font-weight: 600; margin-bottom: 8px; color: #333;">
        ${xDateString}
      </div>
      <div style="margin-bottom: 4px;">
        <span style="color: #666;">Network Utilization:</span> <span style="font-weight: 600; color: #000;">${Highcharts.numberFormat(
          utilization,
          4
        )}%</span>
      </div>
      <div style="border-top: 1px solid #eee; padding-top: 6px; margin-top: 6px;">
        <div style="margin-bottom: 2px;">
          <span style="color: #666;">Transactions (24H):</span> <span style="font-weight: 500; color: #000;">${transactions24h.toLocaleString()}</span>
        </div>
        <div style="margin-bottom: 2px;">
          <span style="color: #666;">Max Txs (24H):</span> <span style="font-weight: 500; color: #000;">${maxTx24h.toLocaleString()}</span>
        </div>
        <div style="margin-bottom: 2px;">
          <span style="color: #666;">Active Nodes:</span> <span style="font-weight: 500; color: #000;">${activeNodes.toLocaleString()}</span>
        </div>
        <div>
          <span style="color: #666;">Nodes Per Shard:</span> <span style="font-weight: 500; color: #000;">${nodesPerShard.toLocaleString()}</span>
        </div>
      </div>
    </div>`
  }

  return (
    <div className={styles.DailyNetworkUtilizationChart}>
      <ContentLayout title="Network Utilization Chart" breadcrumbItems={breadcrumbs} showBackButton>
        <div className={styles.chartContainer}>
          <div className={styles.chartWrapper}>
            {loading ? (
              <div className={styles.loading}>Loading...</div>
            ) : (
              <DailyStatsChart
                title="Network Utilization Chart"
                subTitle="Daily network utilization as a percentage of theoretical max txs capacity"
                height={height}
                data={seriesData}
                yAxisTitle="Utilization (%)"
                yAxisDecimals={4}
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
                The Network Utilization chart shows daily utilization as a percentage of theoretical
                max txs capacity, assuming 1 TPS per shard. For example, 64 active nodes → 32 nodes
                per shard, and utilization is 100 × daily txs / (86,400 × active nodes / nodes per
                shard).
              </p>
              {highest && (
                <div className={styles.highlight}>
                  <div className={styles.highlightIcon}>📍</div>
                  <div className={styles.highlightContent}>
                    <div className={styles.highlightLabel}>HIGHLIGHT</div>
                    <div className={styles.highlightText}>
                      Highest utilization of <strong>{highest.value.toFixed(4)}%</strong> on{' '}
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
                      Lowest utilization of <strong>{lowest.value.toFixed(4)}%</strong> on{' '}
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
                  <div className={styles.currentPriceLabel}>CURRENT UTILIZATION</div>
                  <div className={styles.currentPriceValue}>{Number(current).toFixed(4)}%</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </ContentLayout>
    </div>
  )
}
