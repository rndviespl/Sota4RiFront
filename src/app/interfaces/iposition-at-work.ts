import { ITypePosition } from "./itype-position";

export interface IPositionAtWork {
    positionId: number;
    name: string;
    typeId?: number;
    salaryPerMonth?: number;
    type?: ITypePosition;
    workers?: Worker[];
  }