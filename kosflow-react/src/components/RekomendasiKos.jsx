import { useEffect, useState } from "react";

function RekomendasiKos() {
  const [produk, setProduk] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [cobaLagi, setCobaLagi] = useState(0);

  useEffect(() => {
    async function ambilProduk() {
      setStatus("loading");
      setError("");

      try {
        const response = await fetch(
          "https://dummyjson.com/products/category/salah?limit=6"
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil data produk.");
        }

        const data = await response.json();

        setProduk(data.products);
        setStatus("success");
      } catch (err) {
        setError(err.message);
        setStatus("error");
      }
    }

    ambilProduk();
  }, [cobaLagi]);

  return (
    <section className="panel recommendation-section">
      <div className="section-heading">
        <div>
          <h2>Rekomendasi Perlengkapan Kos</h2>
          <p>
            Temukan perlengkapan yang cocok untuk kamar kosmu.
          </p>
        </div>
        <span className="heading-icon">⌂</span>
      </div>

      {status === "loading" && (
        <div className="api-loading">
          <div className="spinner"></div>
          <p>Memuat rekomendasi perlengkapan kos...</p>
        </div>
      )}

      {status === "error" && (
        <div className="api-error">
          <h3>Oops! Data gagal dimuat.</h3>
          <p>{error}</p>

          <button
            className="btn-primary"
            onClick={() => setCobaLagi((nilai) => nilai + 1)}
          >
            Coba Lagi
          </button>
        </div>
      )}

      {status === "success" && (
        <div className="product-grid">
          {produk.map((item) => (
            <article className="product-card" key={item.id}>
              <img
                src={item.thumbnail}
                alt={item.title}
              />

              <div className="product-info">
                <span className="product-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p className="product-price">
                  ${item.price}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default RekomendasiKos;