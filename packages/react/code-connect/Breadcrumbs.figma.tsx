import figma from '@figma/code-connect'
import { Breadcrumbs } from '@state-complete/react'

figma.connect(Breadcrumbs, '<KIT>?node-id=58-85', {
  example: () => (
    <Breadcrumbs
      items={[
        { label: 'Home', href: '/' },
        { label: 'Projects', href: '/projects' },
        { label: 'Checkout redesign' },
      ]}
    />
  ),
})

// One Crumb is one entry in items; Current is the last one.
figma.connect(Breadcrumbs, '<KIT>?node-id=58-84', {
  props: {
    label: figma.string('Label'),
  },
  example: ({ label }) => <Breadcrumbs items={[{ label, href: '/' }]} />,
})
