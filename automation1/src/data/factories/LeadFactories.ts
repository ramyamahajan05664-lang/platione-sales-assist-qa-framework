export class LeadFactory {

  static hotLead() {
    return {
      name: "Hot Lead",
      priority: "HOT"
    };
  }

  static coldLead() {
    return {
      name: "Cold Lead",
      priority: "COLD"
    };
  }

}