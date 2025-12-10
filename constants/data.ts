export interface IProduct {
  id: number;
  title: string;
  imgURL: string;
  price: string;
  inStock: boolean;
}
const products: IProduct[] = [
  {
    id: 0,
    title: "Xiaomi Mi True Wireless Earbuds",
    imgURL:
      "https://m.media-amazon.com/images/I/51uguxa9nYL._AC._SR360,460.jpg",
    price: "₺134,77",
    inStock: true,
  },
  {
    id: 1,
    title: "General Mobile GM 20",
    imgURL:
      "https://m.media-amazon.com/images/I/51lK00mvFaL._AC._SR180,230.jpg",
    price: "₺1.810,21",
    inStock: true,
  },
  {
    id: 2,
    title: "Philips 58PUS8505/62 The One",
    imgURL:
      "https://m.media-amazon.com/images/I/71zLCzJcXaL._AC._SR360,460.jpg",
    price: "₺6.992,25",
    inStock: false,
  },
  {
    id: 3,
    title: "LG 49UM7100PLB Ultra HD 4K",
    imgURL:
      "https://m.media-amazon.com/images/I/71gAldY8eGL._AC._SR360,460.jpg",
    price: "₺4.614,38",
    inStock: true,
  },
  {
    id: 4,
    title: "Samsung Galaxy M31 SM-M315F",
    imgURL:
      "https://m.media-amazon.com/images/I/71mUIp9oCXL._AC._SR360,460.jpg",
    price: "₺2.995,80",
    inStock: true,
  },
  {
    id: 5,
    title: "Apple AirPods Series 2",
    imgURL:
      "https://m.media-amazon.com/images/I/51XanmiXw0L._AC._SR360,460.jpg",
    price: "₺1.299,00",
    inStock: true,
  },
];
export default products