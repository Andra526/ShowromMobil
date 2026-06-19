import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import type { CarWithBrand } from '@/types';
import { formatCurrency } from './format';

export function exportCarsToPDF(cars: CarWithBrand[]): void {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text('AutoLux Showroom — Data Mobil', 14, 16);
  doc.setFontSize(10);
  doc.setTextColor(120);
  doc.text(`Diekspor pada ${new Date().toLocaleDateString('id-ID')}`, 14, 22);

  autoTable(doc, {
    startY: 28,
    head: [['Nama Mobil', 'Merek', 'Tahun', 'Harga', 'Transmisi', 'Bahan Bakar', 'Status Stok']],
    body: cars.map((c) => [
      c.name,
      c.brand.name,
      String(c.year),
      formatCurrency(c.price),
      c.transmission,
      c.fuel,
      c.stockStatus,
    ]),
    headStyles: { fillColor: [22, 26, 31] },
    styles: { fontSize: 9 },
  });

  doc.save('autolux-data-mobil.pdf');
}

export function exportCarsToExcel(cars: CarWithBrand[]): void {
  const rows = cars.map((c) => ({
    'Nama Mobil': c.name,
    Merek: c.brand.name,
    Tahun: c.year,
    Harga: c.price,
    Transmisi: c.transmission,
    'Bahan Bakar': c.fuel,
    Warna: c.color,
    'Status Stok': c.stockStatus,
    'Stok Qty': c.stockQty,
    Terjual: c.sold,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data Mobil');
  XLSX.writeFile(workbook, 'autolux-data-mobil.xlsx');
}
