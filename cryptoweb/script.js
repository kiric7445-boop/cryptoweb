// Функция для открытия/закрытия выпадающего списка
function toggleDropdown(type) {
    const selector = document.querySelector(`#dropdown-${type}`).parentElement;
    const allSelectors = document.querySelectorAll('.currency-selector');
    
    // Закрываем все другие выпадающие списки
    allSelectors.forEach(s => {
        if (s !== selector) {
            s.classList.remove('active');
        }
    });
    
    // Переключаем текущий список
    selector.classList.toggle('active');
}

// Функция для выбора валюты
function selectCurrency(type, currency) {
    const button = document.querySelector(`#dropdown-${type}`).previousElementSibling;
    const currencyText = button.querySelector('.currency-text');
    const currencyIcon = button.querySelector('.currency-icon');
    
    // Обновляем текст на кнопке
    currencyText.textContent = currency;
    
    // Обновляем иконку в зависимости от выбранной валюты
    currencyIcon.className = 'currency-icon';
    if (currency === 'BTC') {
        currencyIcon.classList.add('btc-icon');
    } else if (currency === 'ETH') {
        currencyIcon.classList.add('eth-icon');
    } else if (currency === 'USDT') {
        currencyIcon.classList.add('usdt-icon');
    } else if (currency === 'LTC') {
        currencyIcon.classList.add('ltc-icon');
    }
    
    // Закрываем выпадающий список
    button.parentElement.classList.remove('active');
    
    // Здесь можно добавить логику конвертации валют
    console.log(`Выбрана валюта ${type}: ${currency}`);
}

// Функция для анимации меню при наведении
function initMenuAnimations() {
    const menuItems = document.querySelectorAll('.menu-item:not(.exchange-btn-menu)');
    
    menuItems.forEach(item => {
        // Анимация при наведении
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.transition = 'all 0.3s ease';
            
            // эффект свечения
            this.style.textShadow = '0 0 10px rgba(237, 138, 43, 0.8)';
        });
        
        // Анимация при уходе курсора
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.textShadow = 'none';
        });
        
        // Анимация при клике
        item.addEventListener('click', function() {
            // Удаляем активный класс у всех пунктов меню
            menuItems.forEach(i => i.classList.remove('active'));
            // Добавляем активный класс к текущему пункту
            this.classList.add('active');
            
            //эффект "вспышки" при клике
            const flash = document.createElement('div');
            flash.style.position = 'absolute';
            flash.style.top = '0';
            flash.style.left = '0';
            flash.style.width = '100%';
            flash.style.height = '100%';
            flash.style.background = 'radial-gradient(circle, rgba(237, 138, 43, 0.4) 0%, transparent 70%)';
            flash.style.borderRadius = '8px';
            flash.style.opacity = '0';
            flash.style.animation = 'flashEffect 0.6s ease-out';
            this.style.position = 'relative';
            this.appendChild(flash);
            
            // Удаляем элемент после анимации
            setTimeout(() => {
                if (flash.parentNode) {
                    flash.parentNode.removeChild(flash);
                }
            }, 600);
        });
    });
    
    // Анимация для кнопки "Обмен"
    const exchangeBtn = document.querySelector('.exchange-btn-menu');
    if (exchangeBtn) {
        exchangeBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        exchangeBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    }
}

//стили для анимации вспышки
function createFlashAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes flashEffect {
            0% {
                opacity: 0;
                transform: scale(0.5);
            }
            50% {
                opacity: 1;
                transform: scale(1.2);
            }
            100% {
                opacity: 0;
                transform: scale(1.5);
            }
        }
        
        @keyframes glowPulse {
            0%, 100% {
                box-shadow: 0 0 8px #ED8A2B, 0 0 15px rgba(237, 138, 43, 0.6);
            }
            50% {
                box-shadow: 0 0 12px #ED8A2B, 0 0 20px rgba(237, 138, 43, 0.8), 0 0 30px rgba(237, 138, 43, 0.4);
            }
        }
    `;
    document.head.appendChild(style);
}

// Инициализация анимаций меню при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    createFlashAnimation();
    initMenuAnimations();
});

// Закрытие выпадающего списка при клике вне его
document.addEventListener('click', function(event) {
    if (!event.target.closest('.currency-selector')) {
        document.querySelectorAll('.currency-selector').forEach(selector => {
            selector.classList.remove('active');
        });
    }
});

// Адаптивность для тач-устройств
document.addEventListener('touchstart', function(event) {
    if (!event.target.closest('.currency-selector')) {
        document.querySelectorAll('.currency-selector').forEach(selector => {
            selector.classList.remove('active');
        });
    }
});