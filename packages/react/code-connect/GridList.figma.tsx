import figma from '@figma/code-connect'
import { GridList } from '@state-complete/react'

figma.connect(GridList, '<KIT>?node-id=70-114', {
  example: () => <GridList label="Files" items={files} selected={selected} onSelectionChange={setSelected} />,
})

figma.connect(GridList, '<KIT>?node-id=70-113', {
  props: {
    title: figma.string('Title'),
    meta: figma.string('Meta'),
    loading: figma.enum('State', { Loading: true }),
  },
  example: ({ title, meta, loading }) => (
    <GridList label="Files" loading={loading} items={[{ id: 'file', title, meta, href: '#' }]} selected={selected} onSelectionChange={setSelected} />
  ),
})
