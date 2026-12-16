import figma from '@figma/code-connect'
import { Avatar, AvatarGroup } from '@state-complete/react'

figma.connect(Avatar, '<KIT>?node-id=20-114', {
  props: {
    size: figma.enum('Size', { '24': 24, '32': 32, '48': 48 }),
    src: figma.enum('Content', { Image: '/people/ana.jpg' }),
    loading: figma.enum('Content', { Loading: true }),
    status: figma.boolean('Status', { true: 'online', false: undefined }),
  },
  example: ({ size, src, loading, status }) => <Avatar name="Ana Ruiz" src={src} size={size} loading={loading} status={status} />,
})

figma.connect(AvatarGroup, '<KIT>?node-id=20-115', {
  example: () => <AvatarGroup people={people} max={3} />,
})
