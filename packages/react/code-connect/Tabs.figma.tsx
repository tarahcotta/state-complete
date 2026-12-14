import figma from '@figma/code-connect'
import { Tabs } from '@state-complete/react'

figma.connect(Tabs, '<KIT>?node-id=56-82', {
  example: () => (
    <Tabs
      label="Project views"
      items={[
        { label: 'Overview', content: <Overview /> },
        { label: 'Files', count: 12, content: <Files /> },
        { label: 'Activity', content: <Activity /> },
      ]}
    />
  ),
})

// A single Tab is one entry in Tabs' items.
figma.connect(Tabs, '<KIT>?node-id=56-81', {
  props: {
    label: figma.string('Label'),
    count: figma.boolean('Show count', { true: 12, false: undefined }),
  },
  example: ({ label, count }) => <Tabs label="Project views" items={[{ label: label, count: count }]} />,
})
