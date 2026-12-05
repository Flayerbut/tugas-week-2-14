function FormPengeluaran({ form, setForm, onTambah }) {
  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.tanggal ||
      !form.kategori ||
      !form.keterangan.trim() ||
      !form.jumlah ||
      Number(form.jumlah) <= 0
    ) {
      alert("Lengkapi semua data pengeluaran terlebih dahulu!");
      return;
    }

    onTambah();
  }

  return (
    <section className="panel" id="tambah">
      <div className="section-heading">
        <div>
          <h2>Tambah Pengeluaran</h2>
          <p>Catat pengeluaran harian selama tinggal di kos.</p>
        </div>
        <span className="heading-icon">＋</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Tanggal Pengeluaran</label>
            <input
              type="date"
              name="tanggal"
              value={form.tanggal}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Kategori</label>
            <select
              name="kategori"
              value={form.kategori}
              onChange={handleChange}
            >
              <option value="">Pilih kategori</option>
              <option value="Makanan">Makanan</option>
              <option value="Transportasi">Transportasi</option>
              <option value="Kebutuhan Kos">Kebutuhan Kos</option>
              <option value="Hiburan">Hiburan</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          <div className="form-group">
            <label>Jumlah Pengeluaran (Rp)</label>
            <input
              type="number"
              name="jumlah"
              placeholder="Contoh: 25000"
              min="1"
              value={form.jumlah}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Keterangan</label>
            <input
              type="text"
              name="keterangan"
              placeholder="Contoh: Makan siang"
              value={form.keterangan}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary">
          + Tambah Pengeluaran
        </button>
      </form>
    </section>
  );
}

export default FormPengeluaran;