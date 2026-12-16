import figma from '@figma/code-connect'
import { Notification, NotificationStack } from '@state-complete/react'

figma.connect(Notification, '<KIT>?node-id=52-331', {
  props: {
    type: figma.enum('Type', { Success: 'success', Undo: 'undo', Error: 'error', Progress: 'progress' }),
    title: figma.enum('Type', { Success: 'Project saved', Undo: 'File deleted', Error: 'Couldn’t save changes', Progress: 'Exporting 12 files' }),
    action: figma.enum('Type', { Undo: { label: 'Undo', onClick: undo }, Error: { label: 'Retry', onClick: retry } }),
  },
  example: ({ type, title, action }) => <Notification type={type} title={title} action={action} onDismiss={dismiss} />,
})

figma.connect(NotificationStack, '<KIT>?node-id=52-332', {
  example: () => (
    <NotificationStack>
      {toasts.map(t => <Notification key={t.id} {...t} onDismiss={() => remove(t.id)} />)}
    </NotificationStack>
  ),
})
