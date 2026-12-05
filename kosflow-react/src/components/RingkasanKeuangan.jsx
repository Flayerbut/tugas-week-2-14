function RingkasanKeuangan({ pemasukan, totalPengeluaran }) {
  const sisaUang = pemasukan - totalPengeluaran;

  function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(angka);
  }

  const dataRingkasan = [
    {
      judul: "Total Pemasukan",
      jumlah: pemasukan,
      icon: "↗",
      warna: "green"
    },
    {
      judul: "Total Pengeluaran",
      jumlah: totalPengeluaran,
      icon: "↘",
      warna: "red"
    },
    {
      judul: "Sisa Uang",
      jumlah: sisaUang,
      icon: "◎",
      warna: "blue"
    }
  ];

  return (
    <section className="summary-section">
      <div className="section-heading">
        <div>
          <h2>Ringkasan Keuangan</h2>
          <p>Pantau kondisi keuangan bulananmu.</p>
        </div>
      </div>

      <div className="summary-grid">
        {dataRingkasan.map((item) => (
          <div className="summary-card" key={item.judul}>
            <div className={`summary-icon ${item.warna}`}>
              {item.icon}
            </div>

            <p>{item.judul}</p>

            <h3>{formatRupiah(item.jumlah)}</h3>
          </div>
        ))}
      </div>

      {sisaUang < 0 && (
        <div className="warning-message">
          Pengeluaran sudah melebihi pemasukan!
        </div>
      )}
    </section>
  );
}

export default RingkasanKeuangan;