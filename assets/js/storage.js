const FAVORITES_KEY = "assetflow-favorites";

function getFavoriteIds() {
    const saved = localStorage.getItem(FAVORITES_KEY);

    if (!saved) {
        return [];
    }

    try {
        return JSON.parse(saved);
    } catch {
        return [];
    }
}

function saveFavoriteIds(ids) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}

function toggleFavoriteId(assetId) {
    const favorites = getFavoriteIds();
    const alreadySaved = favorites.includes(assetId);

    let updatedFavorites;

    if (alreadySaved) {
        updatedFavorites = favorites.filter((id) => id !== assetId);
    } else {
        updatedFavorites = [...favorites, assetId];
    }

    saveFavoriteIds(updatedFavorites);
    return updatedFavorites;
}
