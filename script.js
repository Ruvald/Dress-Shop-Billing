const STORAGE_KEY_PRODUCTS = "comeback_menswear_products_v2";
const STORAGE_KEY_INVOICE_COUNTER = "comeback_menswear_invoice_counter";

const defaultProducts = [
  {
    id: "shirt-classic",
    name: "Classic Formal Shirt (White)",
    category: "Shirt",
    sizes: ["38", "40", "42", "44"],
    price: 899,
    imageUrl:
      "https://images.pexels.com/photos/7697327/pexels-photo-7697327.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "shirt-slimfit",
    name: "Slim Fit Shirt (Navy)",
    category: "Shirt",
    sizes: ["38", "40", "42"],
    price: 999,
    imageUrl:
      "https://images.pexels.com/photos/1568349/pexels-photo-1568349.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "tshirt-graphic",
    name: "Graphic T‑Shirt (Print)",
    category: "T‑Shirt",
    sizes: ["M", "L", "XL"],
    price: 599,
    imageUrl:
      "https://images.pexels.com/photos/6311669/pexels-photo-6311669.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "tshirt-polo",
    name: "Polo T‑Shirt (Solid)",
    category: "T‑Shirt",
    sizes: ["M", "L", "XL"],
    price: 749,
    imageUrl:
      "https://images.pexels.com/photos/10026491/pexels-photo-10026491.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "jeans-slim",
    name: "Slim Fit Jeans (Blue)",
    category: "Jeans",
    sizes: ["30", "32", "34", "36"],
    price: 1499,
    imageUrl:
      "https://images.pexels.com/photos/7671166/pexels-photo-7671166.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "trouser-formal",
    name: "Formal Trouser (Black)",
    category: "Trouser",
    sizes: ["30", "32", "34", "36"],
    price: 1399,
    imageUrl:
      "https://images.pexels.com/photos/7671104/pexels-photo-7671104.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "blazer",
    name: "Party Blazer (Navy)",
    category: "Blazer",
    sizes: ["38", "40", "42"],
    price: 2999,
    imageUrl:
      "https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "kurta-cotton",
    name: "Cotton Kurta (Pastel)",
    category: "Ethnic",
    sizes: ["M", "L", "XL"],
    price: 1199,
    imageUrl:
      "https://images.pexels.com/photos/6311587/pexels-photo-6311587.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "shirt-checks",
    name: "Checks Casual Shirt",
    category: "Shirt",
    sizes: ["38", "40", "42", "44"],
    price: 1049,
    imageUrl:
      "https://images.pexels.com/photos/3755700/pexels-photo-3755700.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "linen-shirt",
    name: "Linen Casual Shirt",
    category: "Shirt",
    sizes: ["38", "40", "42"],
    price: 1299,
    imageUrl:
      "https://images.pexels.com/photos/8386649/pexels-photo-8386649.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "hoodie",
    name: "Casual Hoodie",
    category: "Hoodie",
    sizes: ["M", "L", "XL"],
    price: 1599,
    imageUrl:
      "https://images.pexels.com/photos/7671169/pexels-photo-7671169.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "track-pant",
    name: "Track Pant",
    category: "Bottom",
    sizes: ["M", "L", "XL"],
    price: 899,
    imageUrl:
      "https://images.pexels.com/photos/7671168/pexels-photo-7671168.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "shorts-casual",
    name: "Casual Shorts",
    category: "Shorts",
    sizes: ["30", "32", "34", "36"],
    price: 699,
    imageUrl:
      "https://images.pexels.com/photos/7671167/pexels-photo-7671167.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "sports-jersey",
    name: "Sports Jersey",
    category: "Jersey",
    sizes: ["M", "L", "XL"],
    price: 999,
    imageUrl:
      "https://images.pexels.com/photos/1331795/pexels-photo-1331795.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "waistcoat",
    name: "Formal Waistcoat",
    category: "Suiting",
    sizes: ["38", "40", "42"],
    price: 1899,
    imageUrl:
      "https://images.pexels.com/photos/3755703/pexels-photo-3755703.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "sherwani",
    name: "Designer Sherwani",
    category: "Ethnic",
    sizes: ["38", "40", "42"],
    price: 4999,
    imageUrl:
      "https://images.pexels.com/photos/6311561/pexels-photo-6311561.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

function loadProducts() {
  try {
    const fromStorage = localStorage.getItem(STORAGE_KEY_PRODUCTS);
    if (fromStorage) {
      const parsed = JSON.parse(fromStorage);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("Failed to read stored products", e);
  }
  return defaultProducts;
}

function saveProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
  } catch (e) {
    console.warn("Failed to save products", e);
  }
}

function getNextInvoiceNumber() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_INVOICE_COUNTER);
    let current = raw ? parseInt(raw, 10) : 0;
    if (Number.isNaN(current) || current < 0) current = 0;
    current += 1;
    localStorage.setItem(STORAGE_KEY_INVOICE_COUNTER, String(current));
    return current;
  } catch (e) {
    console.warn("Failed to read/save invoice counter", e);
    return "";
  }
}

function peekNextInvoiceNumber() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_INVOICE_COUNTER);
    let current = raw ? parseInt(raw, 10) : 0;
    if (Number.isNaN(current) || current < 0) current = 0;
    return current + 1;
  } catch {
    return "";
  }
}

let products = loadProducts();
const billItems = [];

const productListEl = document.getElementById("productList");
const searchInputEl = document.getElementById("searchInput");
const priceProductSelectEl = document.getElementById("priceProductSelect");
const newPriceInputEl = document.getElementById("newPriceInput");
const updatePriceBtnEl = document.getElementById("updatePriceBtn");
const billItemsBodyEl = document.getElementById("billItemsBody");
const clearBillBtnEl = document.getElementById("clearBillBtn");

const discountInputEl = document.getElementById("discountInput");
const taxInputEl = document.getElementById("taxInput");
const subTotalDisplayEl = document.getElementById("subTotalDisplay");
const taxAmountDisplayEl = document.getElementById("taxAmountDisplay");
const discountAmountDisplayEl = document.getElementById(
  "discountAmountDisplay"
);
const grandTotalDisplayEl = document.getElementById("grandTotalDisplay");

const printInvoiceBtnEl = document.getElementById("printInvoiceBtn");
const downloadJsonBtnEl = document.getElementById("downloadJsonBtn");

const invoiceNumberEl = document.getElementById("invoiceNumber");
const invoiceDateEl = document.getElementById("invoiceDate");
const customerNameEl = document.getElementById("customerName");
const customerPhoneEl = document.getElementById("customerPhone");
const customerAddressEl = document.getElementById("customerAddress");
const notesInputEl = document.getElementById("notesInput");

const productCardTemplate = document.getElementById("productCardTemplate");
const billRowTemplate = document.getElementById("billRowTemplate");

// New dress form elements
const newDressNameEl = document.getElementById("newDressName");
const newDressCategoryEl = document.getElementById("newDressCategory");
const newDressSizesEl = document.getElementById("newDressSizes");
const newDressPriceEl = document.getElementById("newDressPrice");
const newDressImageEl = document.getElementById("newDressImage");
const imagePreviewEl = document.getElementById("imagePreview");
const addNewDressBtnEl = document.getElementById("addNewDressBtn");

// Update dress photo elements
const updateDressImageEl = document.getElementById("updateDressImage");
const updateImagePreviewEl = document.getElementById("updateImagePreview");
const updateDressNameEl = document.getElementById("updateDressName");

function formatCurrency(value) {
  return "₹" + value.toFixed(2);
}

function renderProducts(filterText = "") {
  const query = filterText.trim().toLowerCase();
  productListEl.innerHTML = "";

  const fragment = document.createDocumentFragment();

  products
    .filter((p) => {
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (Array.isArray(p.sizes) &&
          p.sizes.some((s) => String(s).toLowerCase().includes(query)))
      );
    })
    .forEach((product) => {
      const node = productCardTemplate.content
        .firstElementChild.cloneNode(true);

      const imgEl = node.querySelector(".product-image");
      if (imgEl) {
        const fallbackUrl =
          "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400";
        imgEl.src = product.imageUrl || fallbackUrl;
        imgEl.alt = product.name;
        imgEl.onerror = () => {
          imgEl.onerror = null;
          imgEl.src = fallbackUrl;
        };
      }

      node.querySelector(".product-name").textContent = product.name;
      node.querySelector(
        ".product-meta"
      ).textContent = `${product.category} • Sizes: ${product.sizes.join(
        ", "
      )}`;
      node.querySelector(
        ".product-price"
      ).textContent = formatCurrency(product.price);
      node
        .querySelector(".add-btn")
        .addEventListener("click", () => addProductToBill(product));

      fragment.appendChild(node);
    });

  productListEl.appendChild(fragment);
}

function populatePriceEditor() {
  priceProductSelectEl.innerHTML = "";

  products.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = `${p.name} (${p.category})`;
    priceProductSelectEl.appendChild(opt);
  });

  if (products.length > 0) {
    updateDressNameEl.value = products[0].name;
    newPriceInputEl.value = products[0].price;
    // Show current photo of first product
    if (products[0].imageUrl) {
      updateImagePreviewEl.innerHTML = `<img src="${products[0].imageUrl}" alt="Current photo" />`;
    }
  }
}

function addProductToBill(product) {
  const existing = billItems.find((item) => item.productId === product.id);
  if (existing) {
    existing.qty += 1;
    existing.amount = existing.qty * existing.rate;
  } else {
    billItems.push({
      productId: product.id,
      name: product.name,
      size: product.sizes[0] || "",
      sizes: product.sizes || [], // Store available sizes
      qty: 1,
      rate: product.price,
      amount: product.price,
    });
  }
  renderBillItems();
}

function renderBillItems() {
  billItemsBodyEl.innerHTML = "";
  const fragment = document.createDocumentFragment();

  billItems.forEach((item, index) => {
    const row = billRowTemplate.content.firstElementChild.cloneNode(true);

    row.querySelector(".col-index").textContent = index + 1;
    row.querySelector(".col-name").textContent = item.name;
    
    // Size dropdown
    const sizeSelect = row.querySelector(".col-size-select");
    // Get sizes from item, or try to get from product if not stored
    let availableSizes = item.sizes && item.sizes.length > 0 ? item.sizes : [];
    if (availableSizes.length === 0 && item.productId) {
      const product = products.find((p) => p.id === item.productId);
      if (product && product.sizes) {
        availableSizes = product.sizes;
        item.sizes = product.sizes; // Store for future use
      }
    }
    // If still no sizes, use current size or empty
    if (availableSizes.length === 0) {
      availableSizes = item.size ? [item.size] : [""];
    }
    
    availableSizes.forEach((size) => {
      const option = document.createElement("option");
      option.value = size;
      option.textContent = size;
      if (size === item.size) {
        option.selected = true;
      }
      sizeSelect.appendChild(option);
    });
    
    // If current size is not in available sizes, add it
    if (item.size && !availableSizes.includes(item.size)) {
      const option = document.createElement("option");
      option.value = item.size;
      option.textContent = item.size;
      option.selected = true;
      sizeSelect.insertBefore(option, sizeSelect.firstChild);
    }

    const qtyInput = row.querySelector(".col-qty-input");
    const rateInput = row.querySelector(".col-rate-input");
    const amountCell = row.querySelector(".col-amount");

    qtyInput.value = item.qty;
    rateInput.value = item.rate;
    amountCell.textContent = formatCurrency(item.amount);

    // Size change handler
    sizeSelect.addEventListener("change", () => {
      item.size = sizeSelect.value;
    });

    qtyInput.addEventListener("input", () => {
      const qty = Number(qtyInput.value) || 0;
      item.qty = qty;
      item.amount = item.qty * item.rate;
      amountCell.textContent = formatCurrency(item.amount);
      updateTotals();
    });

    rateInput.addEventListener("input", () => {
      const rate = Number(rateInput.value) || 0;
      item.rate = rate;
      item.amount = item.qty * item.rate;
      amountCell.textContent = formatCurrency(item.amount);
      updateTotals();
    });

    row.querySelector(".remove-row-btn").addEventListener("click", () => {
      billItems.splice(index, 1);
      renderBillItems();
    });

    fragment.appendChild(row);
  });

  billItemsBodyEl.appendChild(fragment);
  updateTotals();
}

function updateTotals() {
  const subTotal = billItems.reduce((sum, item) => sum + item.amount, 0);
  const discount = Number(discountInputEl.value) || 0;
  const taxPercent = Number(taxInputEl.value) || 0;

  const taxableAmount = Math.max(subTotal - discount, 0);
  const taxAmount = (taxableAmount * taxPercent) / 100;
  const grandTotal = taxableAmount + taxAmount;

  subTotalDisplayEl.textContent = formatCurrency(subTotal);
  discountAmountDisplayEl.textContent = formatCurrency(discount);
  taxAmountDisplayEl.textContent = formatCurrency(taxAmount);
  grandTotalDisplayEl.textContent = formatCurrency(grandTotal);
}

function setupEvents() {
  searchInputEl.addEventListener("input", (e) => {
    renderProducts(e.target.value);
  });

  updatePriceBtnEl.addEventListener("click", () => {
    const productId = priceProductSelectEl.value;
    const newName = updateDressNameEl.value.trim();
    const newPrice = Number(newPriceInputEl.value);
    const imageFile = updateDressImageEl.files[0];
    
    if (!productId) {
      alert("Please select a dress");
      return;
    }
    
    if (!newName) {
      alert("Please enter dress name");
      return;
    }
    
    if (isNaN(newPrice) || newPrice < 0) {
      alert("Please enter valid price");
      return;
    }
    
    const product = products.find((p) => p.id === productId);
    if (product) {
      product.name = newName;
      product.price = newPrice;
      
      // Update photo if a new one is uploaded
      if (imageFile) {
        const reader = new FileReader();
        reader.onload = (event) => {
          product.imageUrl = event.target.result;
          saveProducts(products);
          renderProducts(searchInputEl.value);
          populatePriceEditor(); // Refresh dropdown to show new name
          updateImagePreviewEl.innerHTML = "";
          updateDressImageEl.value = "";
          alert("Dress name, price and photo updated successfully!");
        };
        reader.readAsDataURL(imageFile);
      } else {
        saveProducts(products);
        renderProducts(searchInputEl.value);
        populatePriceEditor(); // Refresh dropdown to show new name
        alert("Dress name and price updated successfully!");
      }
    }
  });

  priceProductSelectEl.addEventListener("change", () => {
    const product = products.find((p) => p.id === priceProductSelectEl.value);
    if (product) {
      updateDressNameEl.value = product.name;
      newPriceInputEl.value = product.price;
      // Show current photo
      if (product.imageUrl) {
        updateImagePreviewEl.innerHTML = `<img src="${product.imageUrl}" alt="Current photo" />`;
      } else {
        updateImagePreviewEl.innerHTML = "";
      }
      // Clear file input
      updateDressImageEl.value = "";
    }
  });

  // Image preview when file is selected for update
  updateDressImageEl.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        updateImagePreviewEl.innerHTML = `<img src="${event.target.result}" alt="New photo preview" />`;
      };
      reader.readAsDataURL(file);
    } else {
      // Show current photo if no new file selected
      const product = products.find((p) => p.id === priceProductSelectEl.value);
      if (product && product.imageUrl) {
        updateImagePreviewEl.innerHTML = `<img src="${product.imageUrl}" alt="Current photo" />`;
      } else {
        updateImagePreviewEl.innerHTML = "";
      }
    }
  });

  // Image preview when file is selected
  newDressImageEl.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        imagePreviewEl.innerHTML = `<img src="${event.target.result}" alt="Preview" />`;
      };
      reader.readAsDataURL(file);
    } else {
      imagePreviewEl.innerHTML = "";
    }
  });

  // Add new dress functionality
  addNewDressBtnEl.addEventListener("click", () => {
    const name = newDressNameEl.value.trim();
    const category = newDressCategoryEl.value.trim();
    const sizesStr = newDressSizesEl.value.trim();
    const price = Number(newDressPriceEl.value);
    const imageFile = newDressImageEl.files[0];

    if (!name) {
      alert("Please enter dress name");
      return;
    }
    if (!category) {
      alert("Please select category");
      return;
    }
    if (!sizesStr) {
      alert("Please enter sizes (comma separated)");
      return;
    }
    if (isNaN(price) || price < 0) {
      alert("Please enter valid price");
      return;
    }
    if (!imageFile) {
      alert("Please upload a photo");
      return;
    }

    const sizes = sizesStr.split(",").map((s) => s.trim()).filter((s) => s);
    if (sizes.length === 0) {
      alert("Please enter at least one size");
      return;
    }

    // Convert image to base64 data URL
    const reader = new FileReader();
    reader.onload = (event) => {
      const imageDataUrl = event.target.result;
      const newId = `dress-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      const newProduct = {
        id: newId,
        name: name,
        category: category,
        sizes: sizes,
        price: price,
        imageUrl: imageDataUrl,
      };

      products.push(newProduct);
      saveProducts(products);
      
      // Refresh UI
      renderProducts(searchInputEl.value);
      populatePriceEditor();
      
      // Clear form
      newDressNameEl.value = "";
      newDressCategoryEl.value = "Shirt";
      newDressSizesEl.value = "";
      newDressPriceEl.value = "";
      newDressImageEl.value = "";
      imagePreviewEl.innerHTML = "";
      
      alert(`"${name}" added successfully!`);
    };
    reader.readAsDataURL(imageFile);
  });

  clearBillBtnEl.addEventListener("click", () => {
    if (billItems.length === 0) return;
    if (!confirm("Clear current bill?")) return;
    billItems.splice(0, billItems.length);
    renderBillItems();
  });

  discountInputEl.addEventListener("input", updateTotals);
  taxInputEl.addEventListener("input", updateTotals);

  printInvoiceBtnEl.addEventListener("click", () => {
    // Auto-generate invoice number if empty
    if (!invoiceNumberEl.value.trim()) {
      const autoNo = getNextInvoiceNumber();
      if (autoNo) {
        invoiceNumberEl.value = String(autoNo).padStart(4, "0");
      }
    }
    window.print();
  });

  downloadJsonBtnEl.addEventListener("click", () => {
    if (!invoiceNumberEl.value) {
      const autoNo = getNextInvoiceNumber();
      if (autoNo) {
        invoiceNumberEl.value = String(autoNo).padStart(4, "0");
      }
    }

    const data = {
      invoiceNumber: invoiceNumberEl.value,
      invoiceDate: invoiceDateEl.value,
      customer: {
        name: customerNameEl.value,
        phone: customerPhoneEl.value,
        address: customerAddressEl.value,
      },
      items: billItems,
      discount: Number(discountInputEl.value) || 0,
      taxPercent: Number(taxInputEl.value) || 0,
      totals: {
        subTotal: billItems.reduce((sum, i) => sum + i.amount, 0),
        grandTotal: (() => {
          const sub = billItems.reduce((sum, i) => sum + i.amount, 0);
          const discount = Number(discountInputEl.value) || 0;
          const taxPercent = Number(taxInputEl.value) || 0;
          const taxable = Math.max(sub - discount, 0);
          const tax = (taxable * taxPercent) / 100;
          return taxable + tax;
        })(),
      },
      notes: notesInputEl.value,
      generatedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice_${data.invoiceNumber || "draft"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  if (!invoiceDateEl.value) {
    const today = new Date().toISOString().slice(0, 10);
    invoiceDateEl.value = today;
  }

  if (!invoiceNumberEl.value) {
    const previewNo = peekNextInvoiceNumber();
    if (previewNo) {
      invoiceNumberEl.value = String(previewNo).padStart(4, "0");
    }
  }
}

function init() {
  renderProducts();
  populatePriceEditor();
  setupEvents();
  updateTotals();
}

document.addEventListener("DOMContentLoaded", init);


