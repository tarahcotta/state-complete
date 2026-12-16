import figma from '@figma/code-connect'
import { Feed } from '@state-complete/react'

figma.connect(Feed, '<KIT>?node-id=72-117', {
  example: () => <Feed label="Activity" items={activity} />,
})

// One Feed item is one entry in items.
figma.connect(Feed, '<KIT>?node-id=72-116', {
  props: {
    type: figma.enum('Type', { Comment: 'comment', Event: 'event', System: 'system', Grouped: 'event', Unread: 'comment' }),
    count: figma.enum('Type', { Grouped: 3 }),
    unread: figma.enum('Type', { Unread: true }),
  },
  example: ({ type, count, unread }) => (
    <Feed items={[{ id: 1, type, actor: 'Ana Ruiz', text: 'commented on Checkout', time: '2h ago', count, unread }]} />
  ),
})
