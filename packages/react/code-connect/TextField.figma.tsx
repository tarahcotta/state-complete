import figma from '@figma/code-connect'
import { TextField, Icon } from '@state-complete/react'

figma.connect(TextField, '<KIT>?node-id=6-142', {
  props: {
    label: figma.string('Label'),
    helper: figma.string('Helper'),
    error: figma.enum('State', { Error: 'Add the domain after @, like name@example.com' }),
    disabled: figma.enum('State', { Disabled: true }),
    readOnly: figma.enum('State', { 'Read-only': true }),
    leading: figma.boolean('Show leading', { true: <Icon name="search" />, false: undefined }),
  },
  example: ({ label, helper, error, disabled, readOnly, leading }) => (
    <TextField label={label} helper={helper} error={error} disabled={disabled} readOnly={readOnly} leading={leading} />
  ),
})
