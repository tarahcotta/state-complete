import figma from '@figma/code-connect'
import { Textarea } from '@state-complete/react'

figma.connect(Textarea, '<KIT>?node-id=37-125', {
  props: {
    label: figma.string('Label'),
    maxLength: figma.boolean('Show counter', { true: 280, false: undefined }),
    disabled: figma.enum('State', { Disabled: true }),
    readOnly: figma.enum('State', { 'Read-only': true }),
    error: figma.enum('State', { Error: 'Add a short bio so your team knows who you are.' }),
  },
  example: ({ label, maxLength, disabled, readOnly, error }) => (
    <Textarea label={label} maxLength={maxLength} disabled={disabled} readOnly={readOnly} error={error} value={bio} onChange={e => setBio(e.target.value)} />
  ),
})
