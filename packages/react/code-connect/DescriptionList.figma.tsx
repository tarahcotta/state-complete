import figma from '@figma/code-connect'
import { DescriptionList } from '@state-complete/react'

figma.connect(DescriptionList, '<KIT>?node-id=73-153', {
  props: {
    layout: figma.enum('Layout', { 'Two-column': 'two-column', Stacked: 'stacked', Editable: 'two-column', Loading: 'two-column' }),
    loading: figma.enum('Layout', { Loading: true }),
    onEdit: figma.enum('Layout', { Editable: () => {} }),
  },
  example: ({ layout, loading, onEdit }) => (
    <DescriptionList
      layout={layout}
      loading={loading}
      items={[
        { term: 'Full name', detail: 'Ana Ruiz', onEdit },
        { term: 'Email', detail: 'ana@example.com', onEdit },
        { term: 'Phone', detail: '' },
      ]}
    />
  ),
})
