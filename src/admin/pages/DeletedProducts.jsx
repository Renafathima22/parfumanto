import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import { RotateCcw, Search, Trash2 } from "lucide-react";
import {
  loadAdminData,
  permanentlyDeleteProduct,
  restoreProduct,
} from "../redux/adminSlice";

export default function DeletedProducts() {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { products, loading, error: loadError } = useSelector((state) => state.adminData);
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    dispatch(loadAdminData());
  }, [dispatch]);

  const deletedProducts = products.filter((product) => product.deletedAt);
  const filteredProducts = deletedProducts.filter((product) =>
    `${product.name} ${product.brand || ""} ${product.category || ""}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  async function restore(product) {
    setActionError("");
    setBusyId(product.id);
    try {
      await dispatch(restoreProduct(product.id)).unwrap();
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["products"] }),
        queryClient.invalidateQueries({ queryKey: ["product"] }),
      ]);
    } catch (error) {
      setActionError(error?.message || "Could not restore this product. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteForever(product) {
    if (!window.confirm(`Permanently delete ${product.name}? This cannot be undone.`)) {
      return;
    }

    setActionError("");
    setBusyId(product.id);
    try {
      await dispatch(permanentlyDeleteProduct(product.id)).unwrap();
      await queryClient.invalidateQueries({ queryKey: ["product"] });
    } catch (error) {
      setActionError(error?.message || "Could not permanently delete this product. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CATALOG</p>
          <h1>Deleted Products</h1>
          <p>Restore products or permanently remove them from your catalog.</p>
        </div>
      </div>

      <section className="admin-panel" aria-label="Deleted products">
        <div className="admin-table-tools">
          <div className="admin-search">
            <Search size={16} aria-hidden="true" />
            <input
              aria-label="Search deleted products"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search product, brand..."
            />
          </div>
          <span>{deletedProducts.length} deleted products</span>
        </div>

        {actionError && <p className="admin-error" role="alert">{actionError}</p>}
        {loadError && (
          <p className="admin-error" role="alert">
            Could not load products: {loadError}{" "}
            <button className="admin-light-btn" onClick={() => dispatch(loadAdminData())}>
              Retry
            </button>
          </p>
        )}

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Deleted on</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-table-item">
                      <img src={product.image} alt="" />
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td>{product.brand || "—"}</td>
                  <td>{product.category || "—"}</td>
                  <td>{new Date(product.deletedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        onClick={() => restore(product)}
                        disabled={busyId === product.id}
                        aria-label={`Restore ${product.name}`}
                        title="Restore product"
                      >
                        <RotateCcw size={15} />
                      </button>
                      <button
                        onClick={() => deleteForever(product)}
                        disabled={busyId === product.id}
                        aria-label={`Permanently delete ${product.name}`}
                        title="Permanently delete"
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
              {loading ? "Loading products..." : "No deleted products found."}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
