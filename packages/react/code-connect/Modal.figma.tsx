import figma from '@figma/code-connect'
import { Modal, Button, TextField } from '@state-complete/react'

figma.connect(Modal, '<KIT>?node-id=53-149', {
  variant: { Type: 'Destructive' },
  example: () => (
    <Modal
      open={open}
      onClose={close}
      title="Delete Checkout redesign?"
      description="The project and its 31 files are deleted for everyone. This can't be undone."
      footer={<><Button variant="secondary" onClick={close}>Cancel</Button><Button variant="danger" onClick={remove}>Delete project</Button></>}
    />
  ),
})

figma.connect(Modal, '<KIT>?node-id=53-149', {
  variant: { Type: 'Confirm' },
  example: () => (
    <Modal open={open} onClose={close} title="Publish changes?" description="Everyone with access sees them right away."
      footer={<><Button variant="secondary" onClick={close}>Cancel</Button><Button onClick={publish}>Publish</Button></>} />
  ),
})

figma.connect(Modal, '<KIT>?node-id=53-149', {
  variant: { Type: 'Form' },
  example: () => (
    <Modal open={open} onClose={close} title="Rename project"
      footer={<><Button variant="secondary" onClick={close}>Cancel</Button><Button type="submit">Save</Button></>}>
      <TextField label="Project name" defaultValue={name} />
    </Modal>
  ),
})

figma.connect(Modal, '<KIT>?node-id=53-149', {
  variant: { Type: 'Busy' },
  example: () => (
    <Modal open={open} title="Exporting 31 files" dismissible={false}
      footer={<Button loading>Exporting</Button>} />
  ),
})
