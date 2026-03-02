

export interface Iproduct {
    id: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    rating: number;
    brand: string;
    image: string;
    isAvailable: boolean;
    canReturn? : number
}