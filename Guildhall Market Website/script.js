function openMarketModal(title, details) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalBody').innerText = details;
    document.getElementById('marketModal').style.display = 'flex';
}

function closeMarketModal() {
    document.getElementById('marketModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('marketModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}
