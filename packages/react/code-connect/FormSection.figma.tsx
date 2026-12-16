import figma from '@figma/code-connect'
import { FormSection, TextField, Button } from '@state-complete/react'

figma.connect(FormSection, '<KIT>?node-id=44-216', {
  props: {
    title: figma.string('Title'),
    description: figma.string('Description'),
    status: figma.enum('State', { Saving: 'saving', Saved: 'saved' }),
  },
  example: ({ title, description, status }) => (
    <FormSection
      title={title}
      description={description}
      onSubmit={onSubmit}
      errors={errors}
      submitCount={submitCount}
      status={status}
      actions={<Button type="submit">Save profile</Button>}
    >
      <TextField label="Name" />
    </FormSection>
  ),
})
