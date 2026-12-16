import figma from '@figma/code-connect'
import { CommandPalette } from '@state-complete/react'

figma.connect(CommandPalette, '<KIT>?node-id=66-236', {
  props: {
    loading: figma.enum('State', { Loading: true }),
  },
  example: ({ loading }) => (
    <CommandPalette open={open} onClose={() => setOpen(false)} commands={commands} recent={recentIds} loading={loading} onRun={run} />
  ),
})

// One Command item is one entry in commands.
figma.connect(CommandPalette, '<KIT>?node-id=66-77', {
  props: {
    label: figma.string('Label'),
    hint: figma.string('Hint'),
    shortcut: figma.boolean('Show shortcut', { true: figma.string('Shortcut'), false: undefined }),
  },
  example: ({ label, hint, shortcut }) => (
    <CommandPalette open={open} onClose={close} commands={[{ id: 'cmd', label, hint, shortcut }]} onRun={run} />
  ),
})
