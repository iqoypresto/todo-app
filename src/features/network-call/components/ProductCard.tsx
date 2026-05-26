type ProductCardType = {
    imageUrl: string;
    name: string;
    price: number;
    stocks: number;
    index: number;
}

export default function ProductCard(product:ProductCardType) {
  return (
    <tr>
      <th>
        <label>
          <input type="checkbox" className="checkbox" />
        </label>
      </th>
      <td>{product.index}</td>
      <td>
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="mask mask-squircle h-12 w-12">
              <img src={product.imageUrl} alt="Avatar Tailwind CSS Component" />
            </div>
          </div>
        </div>
      </td>
      <td>{product.name}</td>
      <td>{product.price}</td>
      <td>{product.stocks}</td>
      <th>
        <button className="btn btn-ghost btn-xs">details</button>
      </th>
    </tr>
  );
}
