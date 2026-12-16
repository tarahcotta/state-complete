import figma from '@figma/code-connect'
import { PageHeading, Breadcrumbs, Button } from '@state-complete/react'

figma.connect(PageHeading, '<KIT>?node-id=67-155', {
  props: {
    title: figma.string('Title'),
    level: figma.enum('Level', { Page: 'page', Section: 'section', Card: 'card' }),
    description: figma.boolean('Show description', { true: 'Everything your team is working on.', false: undefined }),
  },
  example: ({ title, level, description }) => (
    <PageHeading
      level={level}
      title={title}
      description={description}
      breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />}
      actions={<Button>New project</Button>}
    />
  ),
})
