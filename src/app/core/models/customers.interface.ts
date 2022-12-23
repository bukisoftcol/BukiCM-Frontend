export interface ICustomers {
    id?:             number;
    name:           string;
    lastName:       string;
    identification: string;
    email?:          string;
    neighborhood:   string;
    address:        string;
    career:         string;
    phone:          string;
    referenceName:  string;
    referencePhone: string;
    isActive?:       boolean;
    atCreated?:      string;
}
