import figma from '@figma/code-connect'
import { ButtonGroup } from '@state-complete/react'

figma.connect(ButtonGroup, '<KIT>?node-id=27-92', {
  example: () => (
    <ButtonGroup
      label="Range"
      options={[
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
        { value: 'month', label: 'Month' },
      ]}
      value={range}
      onChange={setRange}
    />
  ),
})

// One item is one entry in options. Check on → a multi-select toggle group.
figma.connect(ButtonGroup, '<KIT>?node-id=27-91', {
  props: {
    label: figma.string('Label'),
    type: figma.boolean('Check', { true: 'multiple', false: 'single' }),
    disabled: figma.enum('State', { Disabled: true }),
  },
  example: ({ label, type, disabled }) => (
    <ButtonGroup type={type} label="Group name" options={[{ value: 'item', label: label, disabled: disabled }]} value={value} onChange={setValue} />
  ),
})
