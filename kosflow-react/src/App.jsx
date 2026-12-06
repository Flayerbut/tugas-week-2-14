import { useState, useEffect } from "react";

import Header from "./components/Header";
import FormPengeluaran from "./components/FormPengeluaran";
import RingkasanKeuangan from "./components/RingkasanKeuangan";
import DaftarPengeluaran from "./components/DaftarPengeluaran";
import RekomendasiKos from "./components/RekomendasiKos";

import "./App.css";

function App() {
  const [pemasukan] = useState(2500000);

  const [pengeluaran, setPengeluaran] = useState(() => {
    try {
      const dataTersimpan = localStorage.getItem("kosflow-pengeluaran");
      return dataTersimpan ? JSON.parse(dataTersimpan) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "kosflow-pengeluaran",
      JSON.stringify(pengeluaran)
    );
  }, [pengeluaran]);

  const [form, setForm] = useState({
    tanggal: "",
    kategori: "",
    jumlah: "",
    keterangan: ""
  });

  const totalPengeluaran = pengeluaran.reduce(
    (total, item) => total + item.jumlah,
    0
  );

  function tambahPengeluaran() {
    const dataBaru = {
      id: Date.now(),
      tanggal: form.tanggal,
      kategori: form.kategori,
      jumlah: Number(form.jumlah),
      keterangan: form.keterangan.trim()
    };

    setPengeluaran([...pengeluaran, dataBaru]);

    setForm({
      tanggal: "",
      kategori: "",
      jumlah: "",
      keterangan: ""
    });
  }

  function hapusPengeluaran(id) {
    setPengeluaran(
      pengeluaran.filter((item) => item.id !== id)
    );
  }

  return (
    <>
      <Header />

      <main className="container" id="beranda">
        <section className="welcome-section">
          <div>
            <p className="welcome-label">DASHBOARD KEUANGAN</p>
            <h2>Halo, Anak Kos! 👋</h2>
            <p>
              Atur pengeluaranmu dan jaga keuangan tetap terkendali.
            </p>
          </div>
        </section>

        <RingkasanKeuangan
          pemasukan={pemasukan}
          totalPengeluaran={totalPengeluaran}
        />

        <FormPengeluaran
          form={form}
          setForm={setForm}
          onTambah={tambahPengeluaran}
        />

        <DaftarPengeluaran
          pengeluaran={pengeluaran}
          onHapus={hapusPengeluaran}
        />

        <RekomendasiKos />

      </main>

      <footer className="footer">
        <p>© 2026 KosFlow - Kelola Keuangan Kos Lebih Mudah</p>
      </footer>
    </>
  );
}

export default App;