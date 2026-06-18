export class ContactClient {

  async create(data: any) {
    console.log("Creating Contact", data);
  }

  async get(id: number) {
    console.log("Getting Contact", id);
  }

  async delete(id: number) {
    console.log("Deleting Contact", id);
  }

}