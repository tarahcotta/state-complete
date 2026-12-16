import figma from '@figma/code-connect'
import { Calendar } from '@state-complete/react'

figma.connect(Calendar, '<KIT>?node-id=76-351', {
  variant: { Mode: 'Single' },
  example: () => <Calendar value={date} onChange={setDate} min={today} />,
})

figma.connect(Calendar, '<KIT>?node-id=76-351', {
  variant: { Mode: 'Range' },
  example: () => <Calendar mode="range" value={range} onChange={setRange} min={today} />,
})
