import figma from '@figma/code-connect'
import { Checkbox } from '@state-complete/react'

figma.connect(Checkbox, '<KIT>?node-id=7-176', {
  props: {
    label: figma.string('Label'),
    checked: figma.enum('Value', { Unchecked: false, Checked: true, Indeterminate: 'mixed' }),
    disabled: figma.enum('State', { Disabled: true }),
  },
  example: ({ label, checked, disabled }) => <Checkbox label={label} checked={checked} disabled={disabled} />,
})
