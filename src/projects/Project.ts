export class Project {
  id?: number;
  name: string = "";
  description: string = "";
  imageUrl: string = "";
  contractTypeId?: number;
  contractSignedOn: Date = new Date();
  budget: number = 0;
  isActive: boolean = false;

  constructor(initializer?: Partial<Project>) {
    if (initializer) {
      const { contractSignedOn, ...rest } = initializer;

      Object.assign(this, rest);

      if (contractSignedOn) {
        const dateContract = new Date(contractSignedOn);

        this.contractSignedOn = this.isDate(dateContract)
          ? this.contractSignedOn
          : dateContract;
      }
    }
  }

  get isNew(): boolean {
    return this.id === undefined;
  }

  isDate(date: Date) {
    return isNaN(date.getTime());
  }
}
