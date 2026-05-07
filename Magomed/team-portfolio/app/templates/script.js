document.addEventListener('DOMContentLoaded', function() {
    console.log('JS подключен, мозги работают');

    // все кнопки-ссылки в карточках
    var allLinks = document.querySelectorAll('.btn-link');
    for (var i = 0; i < allLinks.length; i++) {
        allLinks[i].addEventListener('click', function(event) {
            event.preventDefault();
            var siteName = this.closest('.site-card').querySelector('.site-name').innerText;
            alert('Переход на сайт: ' + siteName);
        });
    }
});