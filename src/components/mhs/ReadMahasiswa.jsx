import React, { useEffect, useState } from "react";
import { listMahasiswa } from "../../services/mahasiswaServices";
import { Link } from "react-router-dom";

function ReadMahasiswa() {
   const [mahasiswaData, setMahasiswaData] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   const fetchData = async () => {
      try {
         const response = await listMahasiswa();
         setMahasiswaData(response.data.data);
      } catch (error) {
         console.error("Error fetching mahasiswa data: ", error);
         setError("Gagal mengambil data mahasiswa.");
      } finally {
         setLoading(false);
      }
   };

   useEffect(() => {
      fetchData();
   }, []);

   //    const handleDelete = async (id) => {
   //       Swal.fire({
   //          title: "Yakin ingin menghapus data ini ?",
   //          text: "Kamu tidak bisa mengulang kembali!",
   //          icon: "warning",
   //          showCancelButton: true,
   //          confirmButtonColor: "#3085d6",
   //          cancelButtonColor: "#d33",
   //          confirmButtonText: "Ya, Hapus!",
   //       }).then(async (result) => {
   //          if (result.isConfirmed) {
   //             try {
   //                await deleteAset(id);
   //                Swal.fire({
   //                   title: "Terhapus!",
   //                   text: "Data telah berhasil dihapus.",
   //                   icon: "success",
   //                   timer: 1500,
   //                   showConfirmButton: false,
   //                });

   //                fetchAsset();
   //             } catch (error) {
   //                console.error("Gagal menghapus aset:", error);
   //                Swal.fire({
   //                   title: "Gagal!",
   //                   text: "Terjadi kesalahan saat menghapus aset.",
   //                   icon: "error",
   //                });
   //             }
   //          }
   //       });
   //    };

   if (loading) {
      return (
         <div className="text-center mt-5">
            <h4>Loading...</h4>
         </div>
      );
   }

   return (
      <div className="container mt-4">
         <h2 className="mb-4">List Mahasiswa</h2>
         <Link to="/create-mhs" className="btn btn-primary mb-3">
            + Tambah Mahasiswa
         </Link>
         {error && <div className="alert alert-danger">{error}</div>}
         <table border={1} className="table table-striped shadow">
            <thead>
               <tr>
                  <th className="text-center">NIM</th>
                  <th className="text-center">Nama Mahasiswa</th>
                  <th className="text-center">Program Studi</th>
                  <th className="text-center">Beasiswa</th>
                  <th className="text-center">Status</th>
               </tr>
            </thead>
            <tbody>
               {mahasiswaData.length > 0 ? (
                  mahasiswaData.map((item) => (
                     <tr key={item.mhs_nim}>
                        <td className="text-center">{item.mhs_nim}</td>
                        <td className="text-center">{item.mhs_nama}</td>
                        <td className="text-center">{item.mhs_prodi}</td>
                        <td className="text-center">{item.mhs_beasiswa}</td>
                        <td className="text-center">{item.mhs_status}</td>
                     </tr>
                  ))
               ) : (
                  <tr>
                     <td colSpan="8" className="text-center">
                        Tidak ada data ditemukan.
                     </td>
                  </tr>
               )}
            </tbody>
         </table>
      </div>
   );
}
export default ReadMahasiswa;
