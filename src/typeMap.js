import { faker } from "@faker-js/faker";
import { randomString } from "./utils.js";

/**
 * typeMap maps string type names in schema to generator functions.
 * You can extend it or replace entries as needed.
 */
export const typeMap = {
  // generic
  string: (options = {}) => randomString(8, options),
  number: () => Math.floor(Math.random() * 100),
  integer: () => faker.number.int({ min: 0, max: 1000 }),
  float: () => faker.number.float({ min: 0, max: 100, precision: 0.01 }),
  boolean: () => Math.random() > 0.5,
  uuid: () => (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : faker.string.uuid()),
  id: () => faker.string.uuid(),

  // person
  firstName: () => faker.person.firstName(),
  lastName: () => faker.person.lastName(),
  name: () => `${faker.person.firstName()} ${faker.person.lastName()}`,
  gender: () => faker.person.gender(),
  age: () => faker.number.int({ min: 1, max: 100 }),
  job: () => faker.person.jobTitle(),
  middleName: () => faker.name.middleName(),
  prefix: () => faker.name.prefix(),
  suffix: () => faker.name.suffix(),

  // address
  city: () => faker.location.city(),
  country: () => faker.location.country(),
  streetAddress: () => faker.location.streetAddress(),
  zipCode: () => faker.location.zipCode(),
  state: () => faker.location.state(),
  latitude: () => faker.location.latitude(),
  longitude: () => faker.location.longitude(),
  addressGPS: () => `${faker.location.latitude()}, ${faker.location.longitude()}`,

  // internet
  email: () => faker.internet.email(),
  url: () => faker.internet.url(),
  ip: () => faker.internet.ip(),
  userName: () => faker.internet.userName(),
  password: () => faker.internet.password(),
  avatar: () => faker.internet.avatar(),
  domainName: () => faker.internet.domainName(),
  httpMethodGet: () => "GET",
  httpMethodPost: () => "POST",
  httpMethodPut: () => "PUT",
  httpMethodDelete: () => "DELETE",
  httpStatus200: () => 200,
  httpStatus404: () => 404,
  httpStatus500: () => 500,

  // commerce
  product: () => faker.commerce.productName(),
  brand: () => faker.company.name(),
  price: () => faker.commerce.price(),
  department: () => faker.commerce.department(),
  productDescription: () => faker.commerce.productDescription(),

  // date/time
  date: () => faker.date.past().toISOString(),
  dateFuture: () => faker.date.future().toISOString(),
  dateRecent: () => faker.date.recent().toISOString(),
  timestamp: () => Date.now(),
  weekday: () => faker.date.weekday(),
  month: () => faker.date.month(),
  year: () => faker.date.year(),

  // text/lorem
  loremWord: () => faker.lorem.word(),
  loremSentence: () => faker.lorem.sentence(),
  loremParagraph: () => faker.lorem.paragraph(),
  loremWords: (n = 5) => faker.lorem.words(n),
  loremLines: (n = 5) => faker.lorem.lines(n),
  loremSlug: (n = 1) => faker.lorem.slug(n),

  // finance
  account: () => faker.finance.account(),
  accountName: () => faker.finance.accountName(),
  bic: () => faker.finance.bic(),
  bitcoinAddress: () => faker.finance.bitcoinAddress(),
  creditCardCVV: () => faker.finance.creditCardCVV(),
  creditCardIssuer: () => faker.finance.creditCardIssuer(),
  creditCardNumber: () => faker.finance.creditCardNumber(),
  currencyCode: () => faker.finance.currencyCode(),
  currencyName: () => faker.finance.currencyName(),
  currencySymbol: () => faker.finance.currencySymbol(),
  ethereumAddress: () => faker.finance.ethereumAddress(),
  iban: () => faker.finance.iban(),
  litecoinAddress: () => faker.finance.litecoinAddress(),
  mask: () => faker.finance.mask(),
  routingNumber: () => faker.finance.routingNumber(),
  transactionDescription: () => faker.finance.transactionDescription(),
  transactionType: () => faker.finance.transactionType(),

  // images
  imageUrl: (width = 640, height = 480) => faker.image.url({ width, height }),
  avatarUrl: () => faker.internet.avatar(),

  // random/misc
  color: () => faker.color.human(),
  animal: () => faker.animal.type(),
  vehicle: () => faker.vehicle.model(),
  musicGenre: () => faker.music.genre(),
  scienceUnit: () => faker.science.unit(),
  hackerNoun: () => faker.hacker.noun(),
  gitBranch: () => faker.git.branch(),
  databaseColumn: () => faker.database.column(),
  datatypeBigInt: () => faker.datatype.bigInt(),
  systemFileName: () => faker.system.fileName(),
  phone: () => faker.phone.number(),

  // boolean & null
  true: () => true,
  false: () => false,
  null: () => null,
  undefined: () => undefined
};


