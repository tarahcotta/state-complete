import figma from '@figma/code-connect'
import { ActionPanel, Button } from '@state-complete/react'

figma.connect(ActionPanel, '<KIT>?node-id=42-874', {
  props: {
    title: figma.string('Title'),
    description: figma.string('Description'),
    tone: figma.enum('State', { Destructive: 'destructive' }),
    variant: figma.enum('State', { Default: 'secondary', Loading: 'secondary', Success: 'secondary', Destructive: 'danger' }),
    loading: figma.enum('State', { Loading: true }),
    success: figma.enum('State', { Success: 'Done' }),
  },
  example: ({ title, description, tone, variant, loading, success }) => (
    <ActionPanel
      title={title}
      description={description}
      tone={tone}
      success={success}
      action={<Button variant={variant} loading={loading}>{title}</Button>}
    />
  ),
})
