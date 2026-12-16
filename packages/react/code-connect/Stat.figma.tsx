import figma from '@figma/code-connect'
import { Stat, StatGroup } from '@state-complete/react'

figma.connect(Stat, '<KIT>?node-id=74-106', {
  props: {
    label: figma.string('Label'),
    trend: figma.enum('Trend', { 'Up good': 'up', 'Down bad': 'down', 'Up bad': 'up', Neutral: 'neutral' }),
    sentiment: figma.enum('Trend', { 'Up bad': 'bad' }),
    loading: figma.enum('Trend', { Loading: true }),
    value: figma.enum('Trend', { 'Up good': '$48,200', 'Down bad': '$48,200', 'Up bad': '3.1%', Neutral: '1,204', Loading: undefined, 'No data': undefined }),
  },
  example: ({ label, trend, sentiment, loading, value }) => (
    <StatGroup label="Last 30 days">
      <Stat label={label} value={value} trend={trend} sentiment={sentiment} change="12%" period="vs last month" loading={loading} noDataText="Not enough data yet" />
    </StatGroup>
  ),
})
