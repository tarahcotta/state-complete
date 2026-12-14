import figma from '@figma/code-connect'
import { Toggle } from '@state-complete/react'

figma.connect(Toggle, '<KIT>?node-id=40-300', {
  props: {
    label: figma.string('Label'),
    description: figma.boolean('Show description', { true: 'Applies right away', false: undefined }),
    checked: figma.enum('Value', { Off: false, On: true }),
    loading: figma.enum('State', { Loading: true }),
    disabled: figma.enum('State', { Disabled: true }),
  },
  example: ({ label, description, checked, loading, disabled }) => (
    <Toggle label={label} description={description} checked={checked} loading={loading} disabled={disabled} />
  ),
})
