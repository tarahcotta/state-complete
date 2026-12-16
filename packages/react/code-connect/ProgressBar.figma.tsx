import figma from '@figma/code-connect'
import { ProgressBar, Steps } from '@state-complete/react'

figma.connect(ProgressBar, '<KIT>?node-id=60-96', {
  props: {
    status: figma.enum('State', { 'In progress': 'active', Indeterminate: 'active', Paused: 'paused', Error: 'error', Complete: 'complete' }),
    indeterminate: figma.enum('State', { Indeterminate: true }),
    error: figma.enum('State', { Error: 'Import stopped: row 41 has no email.' }),
  },
  example: ({ status, indeterminate, error }) => (
    <ProgressBar label="Uploading 3 files" value={42} status={status} indeterminate={indeterminate} error={error} />
  ),
})

figma.connect(Steps, '<KIT>?node-id=60-124', {
  example: () => (
    <Steps
      label="Checkout"
      items={[
        { label: 'Cart', status: 'complete', href: '/cart' },
        { label: 'Shipping', status: 'current' },
        { label: 'Payment', status: 'upcoming' },
      ]}
    />
  ),
})

// One Step is one entry in items.
figma.connect(Steps, '<KIT>?node-id=60-123', {
  props: {
    label: figma.string('Label'),
    status: figma.enum('State', { Complete: 'complete', Current: 'current', Upcoming: 'upcoming', Error: 'error' }),
  },
  example: ({ label, status }) => <Steps items={[{ label, status }]} />,
})
