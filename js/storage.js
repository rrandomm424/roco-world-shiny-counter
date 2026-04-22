const STORAGE_KEYS = {
    COUNTERS: 'roco_world_counters',
    HISTORY: 'roco_world_history',
    SETTINGS: 'roco_world_settings'
};

const DEFAULT_COUNTER = {
    count: 0,
    lastUpdate: null,
    logs: []
};

const DEFAULT_SETTINGS = {
    theme: 'dark',
    notifications: true,
    sound: false
};

function loadCounters() {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.COUNTERS);
        if (data) {
            return JSON.parse(data);
        }
    } catch (e) {
        console.error('Error loading counters:', e);
    }
    return {};
}

function saveCounters(counters) {
    try {
        localStorage.setItem(STORAGE_KEYS.COUNTERS, JSON.stringify(counters));
    } catch (e) {
        console.error('Error saving counters:', e);
        showToast('保存数据失败', 'error');
    }
}

function getCounter(pokemonId) {
    const counters = loadCounters();
    if (!counters[pokemonId]) {
        counters[pokemonId] = { ...DEFAULT_COUNTER };
        saveCounters(counters);
    }
    return counters[pokemonId];
}

function updateCounter(pokemonId, delta) {
    const counters = loadCounters();
    if (!counters[pokemonId]) {
        counters[pokemonId] = { ...DEFAULT_COUNTER };
    }
    
    const counter = counters[pokemonId];
    const oldCount = counter.count;
    const newCount = Math.max(0, oldCount + delta);
    
    counter.count = newCount;
    counter.lastUpdate = new Date().toISOString();
    
    if (delta > 0) {
        if (!counter.logs) {
            counter.logs = [];
        }
        counter.logs.unshift({
            timestamp: new Date().toISOString(),
            count: newCount,
            delta: delta
        });
        
        if (counter.logs.length > 50) {
            counter.logs = counter.logs.slice(0, 50);
        }
    }
    
    saveCounters(counters);
    return counter;
}

function incrementCounter(pokemonId, amount = 1) {
    return updateCounter(pokemonId, amount);
}

function decrementCounter(pokemonId) {
    return updateCounter(pokemonId, -1);
}

function resetCounter(pokemonId) {
    const counters = loadCounters();
    if (counters[pokemonId]) {
        counters[pokemonId] = { ...DEFAULT_COUNTER };
        saveCounters(counters);
    }
    return counters[pokemonId] || { ...DEFAULT_COUNTER };
}

function getRemainingCount(pokemonId) {
    const counter = getCounter(pokemonId);
    return Math.max(0, GUARANTEE_COUNT - counter.count);
}

function getProgressPercent(pokemonId) {
    const counter = getCounter(pokemonId);
    return Math.min(100, (counter.count / GUARANTEE_COUNT) * 100);
}

function loadHistory() {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
        if (data) {
            return JSON.parse(data);
        }
    } catch (e) {
        console.error('Error loading history:', e);
    }
    return [];
}

function saveHistory(history) {
    try {
        localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    } catch (e) {
        console.error('Error saving history:', e);
    }
}

function addToHistory(pokemonId, count, note = '') {
    const pokemon = getPokemonById(pokemonId);
    if (!pokemon) return;
    
    const history = loadHistory();
    const record = {
        id: Date.now(),
        pokemonId: pokemonId,
        pokemonName: pokemon.name,
        pokemonEmoji: pokemon.emoji,
        count: count,
        note: note,
        timestamp: new Date().toISOString()
    };
    
    history.unshift(record);
    saveHistory(history);
    return record;
}

function removeFromHistory(recordId) {
    const history = loadHistory();
    const newHistory = history.filter(item => item.id !== recordId);
    saveHistory(newHistory);
    return newHistory;
}

function clearAllData() {
    localStorage.removeItem(STORAGE_KEYS.COUNTERS);
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
}

function exportData() {
    const data = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        counters: loadCounters(),
        history: loadHistory(),
        settings: loadSettings()
    };
    return JSON.stringify(data, null, 2);
}

function importData(jsonString) {
    try {
        const data = JSON.parse(jsonString);
        
        if (data.counters) {
            saveCounters(data.counters);
        }
        if (data.history) {
            saveHistory(data.history);
        }
        if (data.settings) {
            saveSettings(data.settings);
        }
        
        return true;
    } catch (e) {
        console.error('Error importing data:', e);
        return false;
    }
}

function loadSettings() {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        if (data) {
            return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
        }
    } catch (e) {
        console.error('Error loading settings:', e);
    }
    return { ...DEFAULT_SETTINGS };
}

function saveSettings(settings) {
    try {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
        console.error('Error saving settings:', e);
    }
}

function formatTimestamp(isoString) {
    if (!isoString) return '-';
    
    const date = new Date(isoString);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) {
        return '刚刚';
    }
    if (diff < 3600000) {
        return `${Math.floor(diff / 60000)}分钟前`;
    }
    if (diff < 86400000) {
        return `${Math.floor(diff / 3600000)}小时前`;
    }
    if (diff < 604800000) {
        return `${Math.floor(diff / 86400000)}天前`;
    }
    
    return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}
