export class ContactFactory {

  static create(overrides = {}) {
    return {
      firstName: "Ramya",
      lastName: "Mahajan",
      email: `ramya${Date.now()}@test.com`,
      phone: "9876543210",
      status: "ACTIVE",
      ...overrides
    };
  }

}