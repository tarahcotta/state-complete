import figma from '@figma/code-connect'
import { AppShell, Sidebar, VerticalNav } from '@state-complete/react'

figma.connect(AppShell, '<KIT>?node-id=68-571', {
  props: {
    layout: figma.enum('Layout', { Stacked: 'stacked', Sidebar: 'sidebar', 'Multi-column': 'multi-column' }),
  },
  example: ({ layout }) => (
    <AppShell
      layout={layout}
      header={<strong>Acme</strong>}
      sidebar={<Sidebar><VerticalNav sections={sections} /></Sidebar>}
      footer="© Acme"
    >
      {page}
    </AppShell>
  ),
})
