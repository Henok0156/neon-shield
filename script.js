document.getElementById('actionBtn').addEventListener('click', () => {
    const status = document.getElementById('status');
    if (status.innerText === 'ACTIVE') {
        status.innerText = 'DISABLED';
        status.style.color = 'red';
    } else {
        status.innerText = 'ACTIVE';
        status.style.color = '#0f0';
    }
});
