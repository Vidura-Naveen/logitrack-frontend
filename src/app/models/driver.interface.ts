export interface Driver {
    id: number;
    name: string;
    isAvailable: boolean;
    location: {
        type: string;       // "Point"
        coordinates: number[]; // [Longitude, Latitude]
    };
}