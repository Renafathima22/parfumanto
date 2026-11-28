import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import { Edit2, Plus, Search, Trash2, X } from "lucide-react";
import { loadAdminData, removeProduct, saveProduct } from "../redux/adminSlice";

const blankProduct = {
  name: "",
  brand: "",
  category: "women",
  price: "",
  originalPrice: "",
  stock: "",
  size: "",
  description: "",
  image: "",
  rating: 4.5,
  reviews: 0,
  featured: false,
  bestseller: false,
  notes: [],
};

export default function AdminProducts() {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { products, loading } = useSelector((state) => state.adminData);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [edit, setEdit] = useState(null);
  const perPage = 8;

  useEffect(() => {
    dispatch(loadAdminData());
  }, [dispatch]);

  const filteredProducts = products.filter(
    (product) =>
      !product.deletedAt &&
      `${product.name} ${product.brand || ""} ${product.category || ""}`
        .toLowerCase()
        .includes(query.toLowerCase())
  );
  const pages = Math.max(1, Math.ceil(filteredProducts.length / perPage));

  function openProduct(product) {
    setEdit({
      ...blankProduct,
      ...product,
      price: product.price ?? "",
      originalPrice: product.originalPrice ?? "",
      stock: product.stock ?? "",
    });
  }

  async function save(event) {
    event.preventDefault();
    const payload = {
      ...edit,
      price: Number(edit.price),
      originalPrice: Number(edit.originalPrice || edit.price),
      stock: Number(edit.stock || 0),
    };

    try {
      await dispatch(saveProduct(payload)).unwrap();
      setEdit(null);
      await queryClient.invalidateQueries({ queryKey: ["products"] });
    } catch (error) {
      window.alert(error?.message || "Could not save this product.");
    }
  }

  async function moveToDeleted(product) {
    if (!window.confirm(`Move ${product.name} to Deleted Products?`)) return;

    try {
      await dispatch(removeProduct(product.id)).unwrap();
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["products"] }),
        queryClient.invalidateQueries({ queryKey: ["product"] }),
      ]);
    } catch (error) {
      window.alert(error?.message || "Could not move this product to Deleted Products.");
    }
  }

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CATALOG</p>
          <h1>Products</h1>
          <p>Manage product inventory and product information.</p>
        </div>
        <button className="admin-primary compact" onClick={() => openProduct(blankProduct)}>
          <Plus size={17} /> Add product
        </button>
      </div>

      <section className="admin-panel">
        <div className="admin-table-tools">
          <div className="admin-search">
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search product, brand..."
              aria-label="Search products"
            />
          </div>
          <span>{filteredProducts.length} products</span>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.slice((page - 1) * perPage, page * perPage).map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-table-item">
                      <img src={product.image} alt="" />
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td>{product.brand || "—"}</td>
                  <td>{product.category || "—"}</td>
                  <td>₹{Number(product.price || 0).toLocaleString()}</td>
                  <td>
                    <span className={`stock-pill ${(product.stock || 0) < 5 ? "low" : ""}`}>
                      {product.stock ?? 0}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button onClick={() => openProduct(product)} aria-label={`Edit ${product.name}`}>
                        <Edit2 size={15} />
                      </button>
                      <button
                        onClick={() => moveToDeleted(product)}
                        aria-label={`Move ${product.name} to deleted products`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filteredProducts.length && (
            <div className="admin-empty">
              {loading ? "Loading products..." : "No products found."}
            </div>
          )}
        </div>

        <div className="admin-pagination">
          <span>Page {page} of {pages}</span>
          <div>
            <button disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>
              Previous
            </button>
            <button disabled={page >= pages} onClick={() => setPage((current) => current + 1)}>
              Next
            </button>
          </div>
        </div>
      </section>

      {edit && (
        <div className="admin-modal-backdrop">
          <form className="admin-modal" onSubmit={save}>
            <div className="modal-head">
              <h2>{edit.id ? "Edit product" : "Add product"}</h2>
              <button type="button" onClick={() => setEdit(null)} aria-label="Close form">
                <X />
              </button>
            </div>
            <div className="admin-form-grid">
              <label>
                Product name
                <input required value={edit.name} onChange={(event) => setEdit({ ...edit, name: event.target.value })} />
              </label>
              <label>
                Brand
                <input value={edit.brand} onChange={(event) => setEdit({ ...edit, brand: event.target.value })} />
              </label>
              <label>
                Category
                <input value={edit.category} onChange={(event) => setEdit({ ...edit, category: event.target.value })} />
              </label>
              <label>
                Size
                <input value={edit.size} onChange={(event) => setEdit({ ...edit, size: event.target.value })} />
              </label>
              <label>
                Price (₹)
                <input type="number" min="0" required value={edit.price} onChange={(event) => setEdit({ ...edit, price: event.target.value })} />
              </label>
              <label>
                Original price
                <input type="number" min="0" value={edit.originalPrice} onChange={(event) => setEdit({ ...edit, originalPrice: event.target.value })} />
              </label>
              <label>
                Stock
                <input type="number" min="0" value={edit.stock} onChange={(event) => setEdit({ ...edit, stock: event.target.value })} />
              </label>
              <label>
                Image URL
                <input value={edit.image} onChange={(event) => setEdit({ ...edit, image: event.target.value })} />
              </label>
            </div>
            <label className="full-label">
              Description
              <textarea rows="3" value={edit.description} onChange={(event) => setEdit({ ...edit, description: event.target.value })} />
            </label>
            <div className="modal-actions">
              <button type="button" className="admin-light-btn" onClick={() => setEdit(null)}>
                Cancel
              </button>
              <button className="admin-primary">Save product</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
