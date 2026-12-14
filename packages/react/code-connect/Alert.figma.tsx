import figma from '@figma/code-connect'
import { Alert, Button } from '@state-complete/react'

figma.connect(Alert, '<KIT>?node-id=52-145', {
  props: {
    tone: figma.enum('Tone', { Info: 'info', Success: 'success', Warning: 'warning', Danger: 'danger' }),
    actions: figma.enum('Type', { 'With actions': <Button variant="secondary">Update card</Button> }),
    onDismiss: figma.boolean('Dismissible', { true: () => {}, false: undefined }),
  },
  example: ({ tone, actions, onDismiss }) => (
    <Alert tone={tone} title="Card expires soon" actions={actions} onDismiss={onDismiss}>
      Update it before 31 Dec to keep your plan.
    </Alert>
  ),
})
