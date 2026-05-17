const modal = document.getElementById('modal');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('cancelBtn');
const overLay = document.getElementById('overlay');


openBtn.addEventListener('click', showModal);

function showModal() {
    modal.style.display = 'block';
    overLay.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
    }, 100);
}

function hideModal() {
    modal.style.display = 'none';
    overLay.style.display = 'none';
    modal.classList.remove('show');
}

closeBtn.addEventListener('click', hideModal);
overLay.addEventListener('click', hideModal);