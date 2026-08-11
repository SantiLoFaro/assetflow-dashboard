function downloadAssetsAsCsv(assets) {
    if (assets.length === 0) {
        alert("There are no assets to export.");
        return;
    }

    const headers = [
        "ID",
        "Name",
        "Type",
        "Status",
        "Location",
        "Department",
        "Assigned To",
        "Purchase Date",
        "Value EUR",
        "Operating System",
        "Serial"
    ];

    const rows = assets.map((asset) => [
        asset.id,
        asset.name,
        asset.type,
        asset.status,
        asset.location,
        asset.department,
        asset.assignedTo,
        asset.purchaseDate,
        asset.value,
        asset.os,
        asset.serial
    ]);

    const csvRows = [headers, ...rows].map((row) =>
        row.map(escapeCsvValue).join(",")
    );

    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "assetflow-inventory.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

function escapeCsvValue(value) {
    const text = String(value);

    if (text.includes(",") || text.includes('"') || text.includes("\n")) {
        return `"${text.replaceAll('"', '""')}"`;
    }

    return text;
}
