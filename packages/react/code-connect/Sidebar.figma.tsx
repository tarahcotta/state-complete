import figma from '@figma/code-connect'
import { Sidebar, VerticalNav } from '@state-complete/react'

figma.connect(Sidebar, '<KIT>?node-id=62-218', {
  props: {
    defaultCollapsed: figma.enum('State', { Expanded: false, Collapsed: true }),
  },
  example: ({ defaultCollapsed }) => (
    <Sidebar defaultCollapsed={defaultCollapsed} header={<strong>Acme</strong>}>
      <VerticalNav sections={sections} />
    </Sidebar>
  ),
})

figma.connect(VerticalNav, '<KIT>?node-id=61-149', {
  example: () => (
    <VerticalNav
      sections={[
        { items: [{ label: 'Home', href: '/', icon: 'home', current: true }, { label: 'Inbox', href: '/inbox', icon: 'inbox', count: 4 }] },
        { heading: 'Projects', collapsible: true, items: [{ label: 'Checkout', href: '/p/checkout' }] },
      ]}
    />
  ),
})

// One Nav item is one entry in a section's items.
figma.connect(VerticalNav, '<KIT>?node-id=61-96', {
  props: {
    label: figma.string('Label'),
    icon: figma.boolean('Show icon', { true: 'home', false: undefined }),
    count: figma.boolean('Show count', { true: figma.string('Count'), false: undefined }),
    current: figma.enum('State', { Current: true }),
    disabled: figma.enum('State', { Disabled: true }),
  },
  example: ({ label, icon, count, current, disabled }) => (
    <VerticalNav sections={[{ items: [{ label, href: '#', icon, count, current, disabled }] }]} />
  ),
})

figma.connect(VerticalNav, '<KIT>?node-id=61-97', {
  props: {
    heading: figma.boolean('Show heading', { true: figma.string('Heading'), false: undefined }),
  },
  example: ({ heading }) => <VerticalNav sections={[{ heading, collapsible: true, items }]} />,
})
