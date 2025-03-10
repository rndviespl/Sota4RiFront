import { IPositionAtWork } from "./iposition-at-work";

export interface ITypePosition {
    typeId: number;
    name: string;
    positionAtWorks?: IPositionAtWork[];
  }