const shareBtn = document.querySelectorAll('.share-btn');
shareBtn.forEach(share => {
    share.addEventListener('click', () => {
        if (navigator.share) {
            navigator.share({
                title: 'Mochi',
                url: window.location.href
            }) .catch((err) => {
                console.log('Перессылка отменена или не удалась');
            });
        }
    })
});

const copyBtn = document.querySelector('#copyBtn');
const copyUrl = document.querySelector('#copyUrl');

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(copyUrl.value)
        .then(() => {
            console.log('Copied!');
        })
        .catch((err) => {
            console.error("Couldn't copy", err);
        });
});

const copyImg = document.querySelector('.link-img');
const originalSrc = copyImg.src;
copyImg.addEventListener('click', () => {
    copyImg.src = 'изображение_2026-12-23_213943566-Photoroom-Photoroom.png';
    setTimeout(() => {
        copyImg.src = originalSrc;
    }, 2000);
})
