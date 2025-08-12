export const roleMap = {
  '67fbfb547b2fcc1a4296c2a6': {
    name: 'user',
    permissions: ['read:superheros']
  },
  '67fbfb547b2fcc1a4296c2a7': {
    name: 'editor',
    permissions: ['read:superheros', 'create:superheros', 'update:superheros']
  },
  '67fbfb547b2fcc1a4296c2a8': {
    name: 'admin',
    permissions: ['read:superheros', 'create:superheros', 'update:superheros', 'delete:superheros']
  }
};