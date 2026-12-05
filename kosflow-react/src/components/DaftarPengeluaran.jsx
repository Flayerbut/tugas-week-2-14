import KartuPengeluaran from "./KartuPengeluaran";

function DaftarPengeluaran({ pengeluaran, onHapus }) {
  return (
    <section className="panel" id="daftar">
      <div className="section-heading">
        <div>
          <h2>Riwayat Pengeluaran</h2>
          <p>Daftar transaksi keuangan yang sudah dicatat.</p>
        </div>

        <span className="total-badge">
          {pengeluaran.length} Transaksi
        </span>
      </div>

      <div className="expense-list">
        {pengeluaran.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">▤</div>
            <h3>Belum ada data pengeluaran</h3>
            <p>
              Tambahkan pengeluaran pertamamu melalui form di atas.
            </p>
          </div>
        ) : (
          pengeluaran.map((item) => (
            <KartuPengeluaran
              key={item.id}
              item={item}
              onHapus={onHapus}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default DaftarPengeluaran;