import figma from '@figma/code-connect'
import { Pagination } from '@state-complete/react'

figma.connect(Pagination, '<KIT>?node-id=59-129', {
  props: {
    page: figma.enum('Position', { First: 1, Middle: 6, Last: 12 }),
  },
  example: ({ page }) => <Pagination page={page} pageCount={12} onChange={setPage} summary="Showing 41–50 of 118" />,
})
