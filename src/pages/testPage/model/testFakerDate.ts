import { faker } from '@faker-js/faker';
import { type TestCourse, type TestUser } from '@/shared/store/types';

export const createRandomUser = (): TestUser => ({
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
})

export const createRandomCourse = (): Omit<TestCourse, "id"> => ({
    title: faker.lorem.sentence(),
    description: faker.lorem.paragraph(),
    price: faker.number.int({ min: 1000, max: 10000 }),
});