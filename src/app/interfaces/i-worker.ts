import { TuiDay } from "@taiga-ui/cdk";
import { IOffice } from "./office";
import { IPositionAtWork } from "./position-at-work";


export interface IWorker {
    workerId: number;
    positionId: number;
    surname: string;
    name: string;
    patronymic: string;
    startDate: TuiDay;
    endDate?: TuiDay| null;
    officeId: number;
    office?: IOffice[];
    position?: IPositionAtWork[];
}
