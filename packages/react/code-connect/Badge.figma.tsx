import figma from '@figma/code-connect'
import { Badge } from '@state-complete/react'

// Type=Removable has no React version yet.
figma.connect(Badge, '<KIT>?node-id=16-327', {
  props: {
    label: figma.string('Label'),
    tone: figma.enum('Tone', { Neutral: 'neutral', Accent: 'accent', Success: 'success', Warning: 'warning', Danger: 'danger' }),
    dot: figma.enum('Type', { Dot: true }),
  },
  example: ({ label, tone, dot }) => <Badge tone={tone} dot={dot}>{label}</Badge>,
})
