document.addEventListener("DOMContentLoaded", () => {
    const sidebarItems = document.querySelectorAll(".sidebar ul li");
    const mainTitle = document.querySelector(".main-content header h1");

    sidebarItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            sidebarItems.forEach(li => li.classList.remove("active"));
            item.classList.add("active");
            const pageName = item.querySelector("a").textContent.trim();
            mainTitle.textContent = `Quản lý ${pageName.toLowerCase()}`;
        });
    });
    const tableBody = document.querySelector(".product-table tbody");

    tableBody.addEventListener("click", (e) => {
        const deleteBtn = e.target.closest(".btn-delete");
        if (!deleteBtn) return;

        const row = deleteBtn.closest("tr");
        const productName = row.querySelector("td:nth-child(2) strong").textContent;

        if (confirm(`Bạn có chắc chắn muốn xóa món "${productName}" không?`)) {
            row.remove();
        }
    });
    const btnAdd = document.querySelector(".btn-add");

    btnAdd.addEventListener("click", () => {
        const name = prompt("Nhập tên món ăn vặt:");
        if (!name) return;

        const desc = prompt("Nhập mô tả món ăn:");
        if (!desc) return;

        const price = prompt("Nhập giá tiền (VNĐ):", "25.000");
        if (!price) return;
        const newRow = document.createElement("tr");
        newRow.innerHTML = `
            <td><img src="https://via.placeholder.com/60" alt="${name}"></td>
            <td><strong>${name}</strong></td>
            <td>${desc}</td>
            <td class="price">${parseInt(price).toLocaleString('vi-VN')}đ</td>
            <td>
                <button class="btn-edit"><i class="fas fa-edit"></i></button>
                <button class="btn-delete"><i class="fas fa-trash"></i></button>
            </td>
        `;

        tableBody.appendChild(newRow);
    });
});