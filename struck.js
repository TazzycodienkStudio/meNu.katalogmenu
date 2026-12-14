function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

const rawData = localStorage.getItem("pesananBakso");
const receiptArea = document.getElementById("receiptArea");
const btnSendWA = document.getElementById("btnSendWA");

if (!rawData) {
  if (receiptArea) {
    receiptArea.innerHTML = `
      <div style="text-align:center; padding: 20px;">
        <h3>Belum Ada Pesanan</h3>
        <p style="margin-top:8px; font-size:0.85rem;">Silakan pilih menu terlebih dahulu di halaman katalog.</p>
      </div>
    `;
  }
  if (btnSendWA) {
    btnSendWA.style.display = "none";
  }
} else {
  const order = JSON.parse(rawData);

  const storeNameEl = document.getElementById("storeName");
  const storeAddressEl = document.getElementById("storeAddress");
  const orderIdEl = document.getElementById("orderId");
  const orderDateEl = document.getElementById("orderDate");

  if (storeNameEl) storeNameEl.textContent = order.storeName || "Muaro Tiram";
  if (storeAddressEl) storeAddressEl.textContent = order.storeAddress || "";
  if (orderIdEl) orderIdEl.textContent = order.orderId || "-";
  if (orderDateEl) orderDateEl.textContent = order.date || "-";

  const tbody = document.getElementById("receiptItems");
  let grandTotal = 0;
  let totalQty = 0;
  let waTextItems = "";

  if (tbody && Array.isArray(order.items)) {
    order.items.forEach((item) => {
      const qty = item.qty || item.quantity || 1;
      const price = Number(item.price) || 0;
      const subtotal = price * qty;

      grandTotal += subtotal;
      totalQty += qty;

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <span class="item-name">${item.name}</span>
          <span class="item-detail">${qty} x ${formatRupiah(price)}</span>
        </td>
        <td class="item-subtotal">${formatRupiah(subtotal)}</td>
      `;
      tbody.appendChild(tr);

      waTextItems += `- ${item.name} (${qty}x) = ${formatRupiah(subtotal)}\n`;
    });
  }

  const totalQtyEl = document.getElementById("totalQty");
  const grandTotalEl = document.getElementById("grandTotal");

  if (totalQtyEl) totalQtyEl.textContent = totalQty + " item";
  if (grandTotalEl) grandTotalEl.textContent = formatRupiah(grandTotal);

  if (btnSendWA) {
    btnSendWA.addEventListener("click", function () {
      const storeName = order.storeName || "Muaro Tiram";
      const message =
        `Halo *${storeName}*, saya ingin konfirmasi pesanan:\n\n` +
        `*No. Struk:* ${order.orderId || "-"}\n` +
        `*Waktu:* ${order.date || "-"}\n\n` +
        `*Rincian Pesanan:*\n${waTextItems}\n` +
        `*Total Bayar: ${formatRupiah(grandTotal)}*\n\n` +
        `Mohon segera diproses ya, terima kasih!`;

      const phone = order.storePhone || "6281266649675";
      const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank");
    });
  }
}