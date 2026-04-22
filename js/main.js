document.addEventListener('DOMContentLoaded', () => {
    console.log('✨ 洛克王国世界 - 异色计数追踪已启动');
    console.log(`📊 当前保底机制: ${GUARANTEE_COUNT} 次必出异色`);
    console.log(`🎲 单次破盾出异色概率: ${(SHINY_PROBABILITY * 100).toFixed(1)}%`);
    
    initUI();
    
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('pokemon-modal');
        if (!modal.classList.contains('active')) return;
        
        const pokemonId = modal.dataset.pokemonId;
        if (!pokemonId) return;
        
        switch (e.key) {
            case 'ArrowUp':
            case '+':
            case '=':
                e.preventDefault();
                incrementCounter(pokemonId);
                updateModal(pokemonId);
                updatePokemonCard(pokemonId);
                break;
                
            case 'ArrowDown':
            case '-':
            case '_':
                e.preventDefault();
                const counter = getCounter(pokemonId);
                if (counter.count > 0) {
                    decrementCounter(pokemonId);
                    updateModal(pokemonId);
                    updatePokemonCard(pokemonId);
                }
                break;
                
            case 'Escape':
                closeModal();
                break;
                
            case 'r':
            case 'R':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    const ctrlCounter = getCounter(pokemonId);
                    if (ctrlCounter.count > 0) {
                        showConfirmModal(
                            '重置计数',
                            `确定要将 ${getPokemonById(pokemonId).name} 的计数重置为0吗？`,
                            () => {
                                resetCounter(pokemonId);
                                updateModal(pokemonId);
                                updatePokemonCard(pokemonId);
                                showToast('计数已重置', 'success');
                            }
                        );
                    }
                }
                break;
        }
    });
    
    window.addEventListener('beforeunload', () => {
    });
    
    showToast('✨ 异色计数追踪已就绪', 'info');
});
