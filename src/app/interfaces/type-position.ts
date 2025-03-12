import { IPositionAtWork } from "./position-at-work";

export interface ITypePosition {
    typeId: number;
    name: string;
    positionAtWorks?: IPositionAtWork[];
  }