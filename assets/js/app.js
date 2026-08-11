// =========================================================
// AssetFlow main application logic
// The code is intentionally split into small, named functions
// so each step is easy to understand and explain.
// =========================================================

// DOM references
const searchInput = document.querySelector("#search-input");
const typeFilter = document.querySelector("#type-filter");
const statusFilter = document.querySelector("#status-filter");
const locationFilter = document.querySelector("#location-filter");
const sortFilter = document.querySelector("#sort-filter");
const filterForm = document.querySelector("#filter-form");

const tableBody = document.querySelector("#asset-table-body");
const resultsCount = document.querySelector("#results-count");
const emptyResults = document.querySelector("#empty-results");

const kpiTotal = document.querySelector("#kpi-total");
const kpiActive = document.querySelector("#kpi-active");
const kpiMaintenance = document.querySelector("#kpi-maintenance");
const kpiValue = document.querySelector("#kpi-value");
const heroTotalAssets = document.querySelector("#hero-total-assets");

const favoritesGrid = document.querySelector("#favorites-grid");

const exportCsvButton = document.querySelector("#export-csv");
const exportTopButton = document.querySelector("#export-top");

const assetDialog = document.querySelector("#asset-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector("#dialog-close");

// This variable always contains the assets currently visible in the table.
let visibleAssets = [...assetsData];

function getUniqueValues(key) {
    const values = assetsData.map((asset) => asset[key]);
    return [...new Set(values)].sort();
}

function populateSelect(selectElement, values) {
    values.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        selectElement.appendChild(option);
    });
}

function initializeFilters() {
    populateSelect(typeFilter, getUniqueValues("type"));
    populateSelect(statusFilter, getUniqueValues("status"));
    populateSelect(locationFilter, getUniqueValues("location"));
}

function getFilteredAssets() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedType = typeFilter.value;
    const selectedStatus = statusFilter.value;
    const selectedLocation = locationFilter.value;

    const filtered = assetsData.filter((asset) => {
        const matchesSearch =
            asset.id.toLowerCase().includes(searchText) ||
            asset.name.toLowerCase().includes(searchText) ||
            asset.department.toLowerCase().includes(searchText) ||
            asset.assignedTo.toLowerCase().includes(searchText);

        const matchesType =
            selectedType === "all" || asset.type === selectedType;

        const matchesStatus =
            selectedStatus === "all" || asset.status === selectedStatus;

        const matchesLocation =
            selectedLocation === "all" || asset.location === selectedLocation;

        return (
            matchesSearch &&
            matchesType &&
            matchesStatus &&
            matchesLocation
        );
    });

    return sortAssets(filtered);
}

function sortAssets(assets) {
    const sorted = [...assets];

    if (sortFilter.value === "value-desc") {
        sorted.sort((a, b) => b.value - a.value);
    } else if (sortFilter.value === "value-asc") {
        sorted.sort((a, b) => a.value - b.value);
    } else if (sortFilter.value === "date-desc") {
        sorted.sort(
            (a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate)
        );
    } else if (sortFilter.value === "date-asc") {
        sorted.sort(
            (a, b) => new Date(a.purchaseDate) - new Date(b.purchaseDate)
        );
    } else {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
}

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IE", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0
    }).format(value);
}

function formatDate(dateString) {
    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).format(new Date(dateString));
}

function createStatusBadge(status) {
    return `<span class="status-badge" data-status="${status}">${status}</span>`;
}

function renderTable(assets) {
    tableBody.innerHTML = "";

    if (assets.length === 0) {
        emptyResults.hidden = false;
        resultsCount.textContent = "0 assets found";
        return;
    }

    emptyResults.hidden = true;
    resultsCount.textContent =
        `${assets.length} asset${assets.length === 1 ? "" : "s"} found`;

    const favoriteIds = getFavoriteIds();

    assets.forEach((asset) => {
        const row = document.createElement("tr");
        const isFavorite = favoriteIds.includes(asset.id);

        row.innerHTML = `
            <td data-label="Asset">
                <button
                    class="asset-name-button"
                    type="button"
                    data-action="details"
                    data-id="${asset.id}"
                >
                    <strong>${asset.name}</strong>
                    <span class="asset-id">${asset.id}</span>
                </button>
            </td>
            <td data-label="Type">${asset.type}</td>
            <td data-label="Status">${createStatusBadge(asset.status)}</td>
            <td data-label="Location">${asset.location}</td>
            <td data-label="Department">${asset.department}</td>
            <td data-label="Value">${formatCurrency(asset.value)}</td>
            <td data-label="Favorite">
                <button
                    class="favorite-button"
                    type="button"
                    data-action="favorite"
                    data-id="${asset.id}"
                    aria-label="${isFavorite ? "Remove" : "Add"} ${asset.name} ${isFavorite ? "from" : "to"} favorites"
                    aria-pressed="${isFavorite}"
                    title="${isFavorite ? "Remove from favorites" : "Add to favorites"}"
                >
                    ${isFavorite ? "★" : "☆"}
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function updateKpis(assets) {
    const activeCount = assets.filter(
        (asset) => asset.status === "Active"
    ).length;

    const maintenanceCount = assets.filter(
        (asset) => asset.status === "Maintenance"
    ).length;

    const totalValue = assets.reduce(
        (sum, asset) => sum + asset.value,
        0
    );

    kpiTotal.textContent = assets.length;
    kpiActive.textContent = activeCount;
    kpiMaintenance.textContent = maintenanceCount;
    kpiValue.textContent = formatCurrency(totalValue);
}

function renderFavorites() {
    const favoriteIds = getFavoriteIds();

    const favoriteAssets = favoriteIds
        .map((id) => assetsData.find((asset) => asset.id === id))
        .filter(Boolean);

    favoritesGrid.innerHTML = "";

    if (favoriteAssets.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="empty-favorites">
                <strong>No favorites yet.</strong>
                <p>Use the star button in the asset table to save devices here.</p>
            </div>
        `;
        return;
    }

    favoriteAssets.forEach((asset) => {
        const card = document.createElement("article");
        card.className = "favorite-card";

        card.innerHTML = `
            <div class="favorite-card__top">
                <div>
                    <span class="asset-id">${asset.id}</span>
                    <h3>${asset.name}</h3>
                    <p>${asset.type} · ${asset.location}</p>
                </div>

                <button
                    class="favorite-button"
                    type="button"
                    data-favorite-card-id="${asset.id}"
                    aria-label="Remove ${asset.name} from favorites"
                    aria-pressed="true"
                >
                    ★
                </button>
            </div>

            <div class="favorite-card__meta">
                <div>
                    <span>Status</span>
                    <strong>${asset.status}</strong>
                </div>
                <div>
                    <span>Value</span>
                    <strong>${formatCurrency(asset.value)}</strong>
                </div>
            </div>
        `;

        favoritesGrid.appendChild(card);
    });
}

function showAssetDetails(assetId) {
    const asset = assetsData.find((item) => item.id === assetId);

    if (!asset) {
        return;
    }

    dialogTitle.textContent = asset.name;

    dialogContent.innerHTML = `
        <div class="dialog-content">
            <div class="detail-grid">
                <div class="detail-item">
                    <span>Asset ID</span>
                    <strong>${asset.id}</strong>
                </div>

                <div class="detail-item">
                    <span>Status</span>
                    <strong>${asset.status}</strong>
                </div>

                <div class="detail-item">
                    <span>Type</span>
                    <strong>${asset.type}</strong>
                </div>

                <div class="detail-item">
                    <span>Location</span>
                    <strong>${asset.location}</strong>
                </div>

                <div class="detail-item">
                    <span>Department</span>
                    <strong>${asset.department}</strong>
                </div>

                <div class="detail-item">
                    <span>Assigned to</span>
                    <strong>${asset.assignedTo}</strong>
                </div>

                <div class="detail-item">
                    <span>Purchase date</span>
                    <strong>${formatDate(asset.purchaseDate)}</strong>
                </div>

                <div class="detail-item">
                    <span>Value</span>
                    <strong>${formatCurrency(asset.value)}</strong>
                </div>

                <div class="detail-item">
                    <span>Operating system</span>
                    <strong>${asset.os}</strong>
                </div>

                <div class="detail-item">
                    <span>Serial</span>
                    <strong>${asset.serial}</strong>
                </div>
            </div>
        </div>
    `;

    assetDialog.showModal();
}

function refreshDashboard() {
    visibleAssets = getFilteredAssets();
    renderTable(visibleAssets);
    updateKpis(visibleAssets);
}

function handleTableClick(event) {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const assetId = button.dataset.id;

    if (button.dataset.action === "details") {
        showAssetDetails(assetId);
    }

    if (button.dataset.action === "favorite") {
        toggleFavoriteId(assetId);
        renderFavorites();
        renderTable(visibleAssets);
    }
}

function handleFavoritesClick(event) {
    const button = event.target.closest("[data-favorite-card-id]");

    if (!button) {
        return;
    }

    toggleFavoriteId(button.dataset.favoriteCardId);
    renderFavorites();
    renderTable(visibleAssets);
}

function resetFilters() {
    // The browser resets the form first.
    // setTimeout lets refreshDashboard run immediately after that reset.
    setTimeout(refreshDashboard, 0);
}

function initializeApp() {
    initializeFilters();

    heroTotalAssets.textContent =
        `${assetsData.length} asset${assetsData.length === 1 ? "" : "s"}`;

    refreshDashboard();
    renderFavorites();

    filterForm.addEventListener("input", refreshDashboard);
    filterForm.addEventListener("change", refreshDashboard);
    filterForm.addEventListener("reset", resetFilters);

    tableBody.addEventListener("click", handleTableClick);
    favoritesGrid.addEventListener("click", handleFavoritesClick);

    exportCsvButton.addEventListener("click", () => {
        downloadAssetsAsCsv(visibleAssets);
    });

    exportTopButton.addEventListener("click", () => {
        downloadAssetsAsCsv(visibleAssets);
    });

    dialogClose.addEventListener("click", () => {
        assetDialog.close();
    });

    assetDialog.addEventListener("click", (event) => {
        if (event.target === assetDialog) {
            assetDialog.close();
        }
    });
}

initializeApp();
