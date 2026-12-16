import figma from '@figma/code-connect'
import { Drawer, Button, TextField } from '@state-complete/react'

figma.connect(Drawer, '<KIT>?node-id=54-190', {
  props: {
    dirty: figma.enum('State', { 'Unsaved changes': true }),
    loading: figma.enum('State', { Loading: true }),
  },
  example: ({ dirty, loading }) => (
    <Drawer open={open} onClose={() => setOpen(false)} title="Edit details" dirty={dirty} loading={loading}
      footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={save}>Save</Button></>}>
      <TextField label="Project name" />
    </Drawer>
  ),
})
