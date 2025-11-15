import { faker } from '@faker-js/faker';

export function createNewUser() {
  return {
    id: faker.number.int({ min: 1000, max: 999999 }),
    username: faker.internet.username(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password({ length: 12 }),
    phone: faker.phone.number(),
    userStatus: faker.number.int({ min: 1, max: 5 })
  };
}
