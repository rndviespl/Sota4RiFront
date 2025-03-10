export interface IOffice {
  officeId: number;
  town?: string;
  address: string;
  officeNum?: string;
  workersCount?: number;
  workers?: Worker[];
}
