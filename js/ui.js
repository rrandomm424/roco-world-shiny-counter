function renderPokemonCard(pokemon, counter) {
    const remaining = GUARANTEE_COUNT - counter.count;
    const progressPercent = Math.min(100, (counter.count / GUARANTEE_COUNT) * 100);
    const isNearGuarantee = remaining <= 10 && remaining > 0;
    const isHighProgress = progressPercent >= 50 && !isNearGuarantee;
    const isGuaranteed = remaining === 0;
    
    let cardClasses = 'pokemon-card';
    let progressClasses = 'progress-bar-fill';
    let remainingClasses = 'progress-remaining';
    
    if (isGuaranteed) {
        progressClasses += ' critical';
        remainingClasses += ' critical';
    } else if (isNearGuarantee) {
        cardClasses += ' near-guarantee';
        progressClasses += ' high';
        remainingClasses += ' critical';
    } else if (isHighProgress) {
        cardClasses += ' high-progress';
        progressClasses += ' high';
    }
    
    const imageUrl = getImageUrl(pokemon);
    
    return `
        <div class="${cardClasses}" data-pokemon-id="${pokemon.id}">
            <div class="pokemon-header">
                <div class="pokemon-image">
                    ${imageUrl ? `<img src="${imageUrl}" alt="${pokemon.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" class="pokemon-image-img">` : ''}
                    <span class="pokemon-emoji" style="${imageUrl ? 'display:none;' : ''}">${pokemon.emoji}</span>
                </div>
                <div class="pokemon-info">
                    <h3 class="pokemon-name">${pokemon.name}</h3>
                    <span class="pokemon-type ${getTypeClass(pokemon.type)}">${getTypeLabel(pokemon.type)}</span>
                </div>
            </div>
            
            <div class="progress-container">
                <div class="progress-label">
                    <span class="progress-text">保底进度</span>
                    <span class="${remainingClasses}">${remaining > 0 ? `剩余 ${remaining} 次` : '✨ 已达成保底'}</span>
                </div>
                <div class="progress-bar-bg">
                    <div class="${progressClasses}" style="width: ${progressPercent}%"></div>
                </div>
            </div>
            
            <div class="pokemon-stats">
                <div class="stat-item">
                    <div class="stat-value count-display">${counter.count}</div>
                    <div class="stat-label">已破盾次数</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value remaining-display">${remaining}</div>
                    <div class="stat-label">距保底剩余</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value progress-display">${progressPercent.toFixed(1)}%</div>
                    <div class="stat-label">完成进度</div>
                </div>
            </div>
            
            <div class="card-counter-section">
                <div class="counter-buttons">
                    <button class="counter-btn card-minus-btn" data-action="minus" title="减少1次">
                        <span>−</span>
                    </button>
                    <button class="counter-btn card-plus-btn" data-action="plus" title="增加1次">
                        <span>+</span>
                    </button>
                </div>
                <div class="quick-buttons">
                    <button class="quick-btn" data-count="5">+5</button>
                    <button class="quick-btn" data-count="10">+10</button>
                    <button class="quick-btn" data-count="20">+20</button>
                </div>
            </div>
            
            <div class="card-actions">
                <button class="card-action-btn reset-btn" data-action="reset" title="重置计数">
                    <span>🔄</span>
                    <span>重置</span>
                </button>
                <button class="card-action-btn catch-btn" data-action="catch" title="获得异色">
                    <span>✨</span>
                    <span>获得</span>
                </button>
            </div>
        </div>
    `;
}

function renderPokemonGrid(containerId, pokemonList) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = pokemonList.map(pokemon => {
        const counter = getCounter(pokemon.id);
        return renderPokemonCard(pokemon, counter);
    }).join('');
}

function updatePokemonCard(pokemonId) {
    const card = document.querySelector(`[data-pokemon-id="${pokemonId}"]`);
    if (!card) return;
    
    const pokemon = getPokemonById(pokemonId);
    if (!pokemon) return;
    
    const counter = getCounter(pokemonId);
    const remaining = GUARANTEE_COUNT - counter.count;
    const progressPercent = Math.min(100, (counter.count / GUARANTEE_COUNT) * 100);
    const isNearGuarantee = remaining <= 10 && remaining > 0;
    const isHighProgress = progressPercent >= 50 && !isNearGuarantee;
    const isGuaranteed = remaining === 0;
    
    card.classList.remove('high-progress', 'near-guarantee');
    if (isNearGuarantee) {
        card.classList.add('near-guarantee');
    } else if (isHighProgress) {
        card.classList.add('high-progress');
    }
    
    const progressFill = card.querySelector('.progress-bar-fill');
    if (progressFill) {
        progressFill.classList.remove('high', 'critical');
        if (isGuaranteed) {
            progressFill.classList.add('critical');
        } else if (isHighProgress || isNearGuarantee) {
            progressFill.classList.add('high');
        }
        progressFill.style.width = `${progressPercent}%`;
    }
    
    const progressRemaining = card.querySelector('.progress-remaining');
    if (progressRemaining) {
        progressRemaining.classList.remove('critical');
        if (isGuaranteed || isNearGuarantee) {
            progressRemaining.classList.add('critical');
        }
        progressRemaining.textContent = remaining > 0 ? `剩余 ${remaining} 次` : '✨ 已达成保底';
    }
    
    const countDisplay = card.querySelector('.count-display');
    if (countDisplay) {
        countDisplay.textContent = counter.count;
    }
    
    const remainingDisplay = card.querySelector('.remaining-display');
    if (remainingDisplay) {
        remainingDisplay.textContent = remaining;
    }
    
    const progressDisplay = card.querySelector('.progress-display');
    if (progressDisplay) {
        progressDisplay.textContent = `${progressPercent.toFixed(1)}%`;
    }
}

function handleCardAction(pokemonId, action, count = null) {
    const pokemon = getPokemonById(pokemonId);
    if (!pokemon) return;
    
    switch (action) {
        case 'plus':
            incrementCounter(pokemonId);
            updatePokemonCard(pokemonId);
            
            const remaining = getRemainingCount(pokemonId);
            if (remaining === 0) {
                showToast(`🎉 ${pokemon.name} 已达成80次保底！异色即将出现！`, 'success');
            } else if (remaining <= 10) {
                showToast(`${pokemon.name} 距离保底仅剩 ${remaining} 次！`, 'warning');
            }
            break;
            
        case 'minus':
            const currentCounter = getCounter(pokemonId);
            if (currentCounter.count > 0) {
                decrementCounter(pokemonId);
                updatePokemonCard(pokemonId);
            }
            break;
            
        case 'quick':
            if (count) {
                incrementCounter(pokemonId, count);
                updatePokemonCard(pokemonId);
                
                const rem = getRemainingCount(pokemonId);
                if (rem === 0) {
                    showToast(`🎉 ${pokemon.name} 已达成80次保底！异色即将出现！`, 'success');
                } else if (rem <= 10) {
                    showToast(`${pokemon.name} 距离保底仅剩 ${rem} 次！`, 'warning');
                }
            }
            break;
            
        case 'reset':
            const counterDataReset = getCounter(pokemonId);
            if (counterDataReset.count === 0) {
                showToast('计数已经为0了', 'info');
                return;
            }
            
            showConfirmModal(
                '重置计数',
                `确定要将 ${pokemon.name} 的计数重置为0吗？`,
                () => {
                    resetCounter(pokemonId);
                    updatePokemonCard(pokemonId);
                    showToast(`${pokemon.name} 计数已重置`, 'success');
                }
            );
            break;
            
        case 'catch':
            const counterDataCatch = getCounter(pokemonId);
            if (counterDataCatch.count === 0) {
                showToast('还没有破盾记录', 'warning');
                return;
            }
            
            showConfirmModal(
                '🎉 恭喜获得异色！',
                `确定要记录 ${pokemon.name} 的异色获得吗？\n\n本次共破盾 ${counterDataCatch.count} 次`,
                () => {
                    addToHistory(pokemonId, counterDataCatch.count);
                    resetCounter(pokemonId);
                    updatePokemonCard(pokemonId);
                    showToast(`✨ 恭喜获得 ${pokemon.name} 的异色！`, 'success');
                }
            );
            break;
    }
}

function renderHistory() {
    const container = document.getElementById('history-container');
    if (!container) return;
    
    const history = loadHistory();
    
    if (history.length === 0) {
        container.innerHTML = `
            <div class="history-empty">
                <span class="empty-icon">📜</span>
                <p>暂无获得记录</p>
                <span class="empty-tip">当你获得异色精灵后，点击卡片上的「获得」按钮即可记录</span>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="history-list">
            ${history.map(item => `
                <div class="history-item" data-record-id="${item.id}">
                    <div class="history-item-image">
                        <span class="pokemon-emoji">${item.pokemonEmoji}</span>
                    </div>
                    <div class="history-item-info">
                        <div class="history-item-name">${item.pokemonName}</div>
                        <div class="history-item-detail">
                            破盾 <span class="highlight">${item.count}</span> 次后获得异色
                            ${item.note ? ` · ${item.note}` : ''}
                        </div>
                    </div>
                    <div class="history-item-time">${formatTimestamp(item.timestamp)}</div>
                    <div class="history-item-actions">
                        <button class="history-delete-btn" title="删除记录">🗑️</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    const deleteButtons = container.querySelectorAll('.history-delete-btn');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const historyItem = btn.closest('.history-item');
            const recordId = parseInt(historyItem.dataset.recordId);
            
            showConfirmModal(
                '删除记录',
                '确定要删除这条获得记录吗？此操作不可恢复。',
                () => {
                    removeFromHistory(recordId);
                    renderHistory();
                    showToast('记录已删除', 'success');
                }
            );
        });
    });
}

let currentConfirmCallback = null;

function showConfirmModal(title, message, callback) {
    const modal = document.getElementById('confirm-modal');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    currentConfirmCallback = callback;
    modal.classList.add('active');
}

function closeConfirmModal() {
    const modal = document.getElementById('confirm-modal');
    modal.classList.remove('active');
    currentConfirmCallback = null;
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3500);
}

function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    
    document.querySelectorAll('.tab-content').forEach(content => {
        const contentTabId = content.id.replace('tab-', '');
        content.classList.toggle('active', contentTabId === tabId);
    });
    
    if (tabId === 'history') {
        renderHistory();
    }
}

function initTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.tab);
        });
    });
}

function initCardActions() {
    document.addEventListener('click', (e) => {
        const card = e.target.closest('.pokemon-card');
        if (!card) return;
        
        const pokemonId = card.dataset.pokemonId;
        if (!pokemonId) return;
        
        const minusBtn = e.target.closest('.card-minus-btn');
        if (minusBtn) {
            e.stopPropagation();
            handleCardAction(pokemonId, 'minus');
            return;
        }
        
        const plusBtn = e.target.closest('.card-plus-btn');
        if (plusBtn) {
            e.stopPropagation();
            handleCardAction(pokemonId, 'plus');
            return;
        }
        
        const quickBtn = e.target.closest('.quick-btn');
        if (quickBtn) {
            e.stopPropagation();
            const count = parseInt(quickBtn.dataset.count);
            handleCardAction(pokemonId, 'quick', count);
            return;
        }
        
        const resetBtn = e.target.closest('.reset-btn');
        if (resetBtn) {
            e.stopPropagation();
            handleCardAction(pokemonId, 'reset');
            return;
        }
        
        const catchBtn = e.target.closest('.catch-btn');
        if (catchBtn) {
            e.stopPropagation();
            handleCardAction(pokemonId, 'catch');
            return;
        }
    });
}

function initConfirmModal() {
    document.getElementById('confirm-cancel').addEventListener('click', closeConfirmModal);
    document.querySelector('#confirm-modal .modal-overlay').addEventListener('click', closeConfirmModal);
    
    document.getElementById('confirm-ok').addEventListener('click', () => {
        if (currentConfirmCallback) {
            currentConfirmCallback();
        }
        closeConfirmModal();
    });
}

function initExportImport() {
    document.getElementById('export-btn').addEventListener('click', () => {
        const data = exportData();
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `roco-world-shiny-counter-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showToast('数据已导出', 'success');
    });
    
    document.getElementById('import-file').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target.result;
            if (importData(content)) {
                renderAllGrids();
                renderHistory();
                showToast('数据导入成功！', 'success');
            } else {
                showToast('数据导入失败，请检查文件格式', 'error');
            }
        };
        reader.readAsText(file);
        
        e.target.value = '';
    });
    
    document.getElementById('import-btn').addEventListener('click', () => {
        document.getElementById('import-file').click();
    });
    
    document.getElementById('reset-all-btn').addEventListener('click', () => {
        showConfirmModal(
            '重置所有数据',
            '确定要重置所有数据吗？这将清除所有计数和历史记录，此操作不可恢复！',
            () => {
                clearAllData();
                renderAllGrids();
                renderHistory();
                showToast('所有数据已重置', 'success');
            }
        );
    });
}

function renderAllGrids() {
    renderPokemonGrid('seasonal-grid', POKEMON_DATA.seasonal);
    renderPokemonGrid('regular-grid', POKEMON_DATA.regular);
    renderPokemonGrid('battlepass-grid', POKEMON_DATA.battlepass);
}

function initUI() {
    renderAllGrids();
    initTabs();
    initCardActions();
    initConfirmModal();
    initExportImport();
}
