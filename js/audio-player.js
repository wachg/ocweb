// ===================================
// OC Showcase - Audio Player Enhancement
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const audioPlayers = document.querySelectorAll('.audio-player');
    
    audioPlayers.forEach(player => {
        // Track play events
        player.addEventListener('play', function() {
            const audioId = this.querySelector('source')?.dataset?.audioId || 
                           this.dataset?.audioId;
            
            // Send analytics (optional)
            if (audioId) {
                fetch(`/audio/play/${audioId}`, { method: 'GET' }).catch(() => {});
            }
        });
        
        // Style the audio player
        player.style.width = '100%';
        player.style.height = '40px';
        
        // Add loading state
        player.addEventListener('loadstart', function() {
            this.style.opacity = '0.5';
        });
        
        player.addEventListener('canplay', function() {
            this.style.opacity = '1';
        });
        
        player.addEventListener('error', function() {
            console.warn('Audio failed to load:', this.src);
            this.style.display = 'none';
            
            const errorMsg = document.createElement('p');
            errorMsg.className = 'audio-error';
            errorMsg.textContent = '音频加载失败，请稍后再试';
            errorMsg.style.color = '#e74c3c';
            errorMsg.style.fontSize = '0.85rem';
            this.parentNode.appendChild(errorMsg);
        });
    });
    
    // Download tracking
    document.querySelectorAll('.btn-download').forEach(btn => {
        btn.addEventListener('click', function() {
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Show download started message
            const originalText = this.textContent;
            this.textContent = '⏳ 下载中...';
            
            setTimeout(() => {
                this.textContent = originalText;
            }, 2000);
        });
    });
});
