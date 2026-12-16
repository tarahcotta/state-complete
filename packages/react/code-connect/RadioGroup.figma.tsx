import figma from '@figma/code-connect'
import { RadioGroup } from '@state-complete/react'

figma.connect(RadioGroup, '<KIT>?node-id=39-254', {
  props: {
    label: figma.string('Legend'),
    error: figma.enum('State', { Error: 'Choose how we should reach you.' }),
  },
  example: ({ label, error }) => (
    <RadioGroup
      label={label}
      error={error}
      options={[
        { value: 'email', label: 'Email' },
        { value: 'sms', label: 'Text message', description: 'Standard rates apply' },
      ]}
      value={value}
      onChange={setValue}
    />
  ),
})

// One Radio is one entry in options.
figma.connect(RadioGroup, '<KIT>?node-id=39-209', {
  props: {
    label: figma.string('Label'),
    description: figma.boolean('Show description', { true: figma.string('Description'), false: undefined }),
    disabled: figma.enum('State', { Disabled: true }),
  },
  example: ({ label, description, disabled }) => (
    <RadioGroup label="Group name" options={[{ value: 'option', label, description, disabled }]} value={value} onChange={setValue} />
  ),
})
