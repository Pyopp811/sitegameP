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