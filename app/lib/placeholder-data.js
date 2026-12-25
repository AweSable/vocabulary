const users = [
  {
    id: 'd6e15727-9fe1-4961-8c5b-ea44a9bd81aa',
    name: 'User',
    email: 'user@nextmail.com',
    password: '123456',
  },
  {
    id: '3958dc9e-712f-4377-85e9-fec4b6a6442a',
    name: 'Delba de Oliveira',
    email: 'delba@oliveira.com',
    password: 'qwerty',
  },
];

const state = [
  {
    user_id: users[0].id,
    user_settings: 'https://gsge9um8mezyozhb.public.blob.vercel-storage.com/user1settings.json',
  },
  {
    user_id: users[1].id,
    user_settings: 'https://gsge9um8mezyozhb.public.blob.vercel-storage.com/user2settings.json',
  },
  // ...
];

export { users, state };