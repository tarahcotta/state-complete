import figma from '@figma/code-connect'
import { Navbar, Avatar } from '@state-complete/react'

figma.connect(Navbar, '<KIT>?node-id=64-230', {
  example: () => (
    <Navbar
      brand={<strong>Acme</strong>}
      links={[
        { label: 'Projects', href: '/projects', current: true },
        { label: 'Team', href: '/team' },
        { label: 'Billing', href: '/billing' },
      ]}
      actions={<Avatar name="Ana Ruiz" size={32} />}
    />
  ),
})

// One Top nav link is one entry in links.
figma.connect(Navbar, '<KIT>?node-id=64-69', {
  props: {
    label: figma.string('Label'),
    current: figma.enum('State', { Current: true }),
  },
  example: ({ label, current }) => <Navbar links={[{ label, href: '#', current }]} />,
})
