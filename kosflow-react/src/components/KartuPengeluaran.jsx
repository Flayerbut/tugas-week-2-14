function KartuPengeluaran({ item, onHapus }) {
  function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(angka);
  }

  return (
    <div className="expense-card">
      <div className="expense-info">
        <div className="expense-category">
          {item.kategori}
        </div>

        <h3>{item.keterangan}</h3>

        <p>{item.tanggal}</p>
      </div>

      <div className="expense-action">
        <strong>{formatRupiah(item.jumlah)}</strong>

        <button
          className="btn-delete"
          onClick={() => onHapus(item.id)}
        >
          Hapus
        </button>
      </div>
    </div>
  );
}

export default KartuPengeluaran;