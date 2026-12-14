import figma from '@figma/code-connect'
import { Select } from '@state-complete/react'

figma.connect(Select, '<KIT>?node-id=41-144', {
  props: {
    label: figma.string('Label'),
    error: figma.enum('State', { Error: 'Choose a time zone to continue' }),
    disabled: figma.enum('State', { Disabled: true }),
  },
  example: ({ label, error, disabled }) => (
    <Select label={label} placeholder="Choose one" options={options} value={value} onChange={setValue} error={error} disabled={disabled} />
  ),
})
