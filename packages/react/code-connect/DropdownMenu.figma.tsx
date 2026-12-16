import figma from '@figma/code-connect'
import { DropdownMenu } from '@state-complete/react'

// The Dropdown frame shows the trigger plus its open menu; Menu item is one entry in items.
figma.connect(DropdownMenu, '<KIT>?node-id=30-144', {
  example: () => (
    <DropdownMenu
      label="Options"
      items={[
        { label: 'Edit', value: 'edit', icon: 'edit', shortcut: '⌘E' },
        { label: 'Duplicate', value: 'duplicate' },
        { label: 'Delete', value: 'delete', destructive: true },
      ]}
      onSelect={onSelect}
    />
  ),
})

figma.connect(DropdownMenu, '<KIT>?node-id=30-78', {
  props: {
    label: figma.string('Label'),
    shortcut: figma.boolean('Show shortcut', { true: figma.string('Shortcut'), false: undefined }),
    checked: figma.enum('State', { Checked: true }),
    disabled: figma.enum('State', { Disabled: true }),
    destructive: figma.enum('State', { Destructive: true }),
  },
  example: ({ label, shortcut, checked, disabled, destructive }) => (
    <DropdownMenu label="Options" items={[{ label, shortcut, checked, disabled, destructive }]} onSelect={onSelect} />
  ),
})
