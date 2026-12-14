import figma from '@figma/code-connect'
import { Card, Button } from '@state-complete/react'

figma.connect(Card, '<KIT>?node-id=78-109', {
  props: {
    title: figma.enum('Type', { Header: figma.string('Title'), 'Header + footer': figma.string('Title') }),
    footer: figma.enum('Type', { Footer: <Button>Save</Button>, 'Header + footer': <Button>Save</Button> }),
  },
  example: ({ title, footer }) => (
    <Card title={title} headingLevel={2} footer={footer}>
      {/* content */}
    </Card>
  ),
})
