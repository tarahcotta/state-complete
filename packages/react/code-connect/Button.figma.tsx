import figma from '@figma/code-connect'
import { Button, Icon } from '@state-complete/react'

figma.connect(Button, '<KIT>?node-id=5-28', {
  props: {
    variant: figma.enum('Type', { Primary: 'primary', Secondary: 'secondary', Danger: 'danger' }),
    disabled: figma.enum('State', { Disabled: true }),
    loading: figma.enum('State', { Loading: true }),
    label: figma.string('Label'),
    leading: figma.boolean('Show leading', { true: <Icon name="plus" />, false: undefined }),
    trailing: figma.boolean('Show trailing', { true: <Icon name="chevron-down" />, false: undefined }),
  },
  example: ({ variant, disabled, loading, label, leading, trailing }) => (
    <Button variant={variant} disabled={disabled} loading={loading} leading={leading} trailing={trailing}>
      {label}
    </Button>
  ),
})
