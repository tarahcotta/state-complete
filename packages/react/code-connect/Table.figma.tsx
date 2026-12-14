import figma from '@figma/code-connect'
import { Table } from '@state-complete/react'

// Layout=Wide is automatic above 640px; below it the table uses narrowLayout.
figma.connect(Table, '<KIT>?node-id=69-492', {
  props: {
    narrowLayout: figma.enum('Layout', { Scroll: 'scroll', Stacked: 'stacked' }),
    loading: figma.enum('State', { Loading: true }),
    empty: figma.enum('State', { Empty: 'No projects yet. Create one to get started.' }),
  },
  example: ({ narrowLayout, loading, empty }) => (
    <Table
      caption="Projects"
      columns={columns}
      rows={rows}
      sort={sort}
      onSortChange={setSort}
      selected={selected}
      onSelectionChange={setSelected}
      narrowLayout={narrowLayout}
      loading={loading}
      empty={empty}
    />
  ),
})
