import { ITypePosition } from "./type-position";

export interface IPositionAtWork {
    positionId: number;
    name: string;
    typeId?: number;
    salaryPerMonth?: number;
    type?: ITypePosition;
    workers?: Worker[];
  }