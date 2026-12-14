import figma from '@figma/code-connect'
import { Combobox } from '@state-complete/react'

// State=Loading has no React prop yet: pass options when they arrive.
figma.connect(Combobox, '<KIT>?node-id=42-233', {
  props: {
    label: figma.string('Label'),
    error: figma.enum('State', { Error: 'Choose a city from the list' }),
    emptyText: figma.enum('State', { 'No results': 'No matches. Check the spelling.' }),
  },
  example: ({ label, error, emptyText }) => (
    <Combobox label={label} options={options} value={value} onChange={setValue} error={error} emptyText={emptyText} />
  ),
})
