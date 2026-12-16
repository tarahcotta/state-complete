import figma from '@figma/code-connect'
import { DataList, ListItem, Button } from '@state-complete/react'

figma.connect(DataList, '<KIT>?node-id=8-131', {
  props: {
    loading: figma.enum('State', { Loading: true }),
    error: figma.enum('State', { Error: 'Members couldn’t load.' }),
    partial: figma.enum('State', { Partial: '2 members couldn’t be loaded.' }),
    actions: figma.boolean('Show header actions', { true: <Button>Invite</Button>, false: undefined }),
  },
  example: ({ loading, error, partial, actions }) => (
    <DataList title="Members" loading={loading} error={error} partial={partial} onRetry={reload} actions={actions}
      empty={<p>No members yet. Invite your team to get started.</p>}>
      {members.map(m => <ListItem key={m.id} avatar={m.name} title={m.name} meta={m.role} href={m.url} />)}
    </DataList>
  ),
})

figma.connect(ListItem, '<KIT>?node-id=23-216', {
  props: {
    title: figma.string('Title'),
    meta: figma.string('Meta'),
    selected: figma.enum('State', { Selected: true }),
    trailing: figma.boolean('Show trailing', { true: <Button variant="secondary" aria-label="More actions">…</Button>, false: undefined }),
  },
  example: ({ title, meta, selected, trailing }) => <ListItem avatar={title} title={title} meta={meta} selected={selected} trailing={trailing} href="#" />,
})
