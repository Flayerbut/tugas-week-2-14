function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="brand">
          <span className="brand-icon">K</span>
          <div>
            <h1>KosFlow</h1>
            <p>Kelola keuangan kos lebih mudah</p>
          </div>
        </div>

        <nav className="navigation">
          <a href="#beranda">Beranda</a>
          <a href="#tambah">Tambah Pengeluaran</a>
          <a href="#daftar">Riwayat</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;