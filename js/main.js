/*
if (document.querySelector('.conveniencesec_mainpage_content_main_map')) {

    function init() {

        const map = new ymaps.Map('map', {
            center: [54.710325, 20.510053],
            zoom: 10,
            controls: [
                'zoomControl',
                'geolocationControl',
                'fullscreenControl',
                'typeSelector'
            ]
        }, {
            suppressMapOpenBlock: true
        });

        // Адреса с заранее заданными координатами
        const locations = [
            {
                address: 'Согласия, 44',
                coords: [54.749609, 20.487699],
                price: '5250 ₽/г'
            },
            {
                address: 'Дадаева, 63',
                coords: [54.729813, 20.542512],
                price: '5250 ₽/г'
            },
            {
                address: 'Ул. Громовой, 40-50',
                coords: [54.670244, 20.500272],
                price: '5250 ₽/г'
            },
            {
                address: 'Аксакова, 137',
                coords: [54.711244, 20.586305],
                price: '5250 ₽/г'
            },
            {
                address: 'Правобережная, 12',
                coords: [54.591496, 22.199410],
                price: '5250 ₽/г'
            }
        ];

        // Шаблон карточки
        const cardLayout = ymaps.templateLayoutFactory.createClass(`
            <div style="
                width: 192px;
                box-sizing: border-box;
                background: #FFFFFF;
                border: 1px solid #E5E8E5;
                border-radius: 12px;
                padding: 12px 9px;
                font-family: "Onest", sans-serif;
                box-shadow: 0 2px 8px rgba(0,0,0,0.04);
                white-space: nowrap;
                pointer-events: none;
            ">

                <div style="
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    font-family: 'Onest', sans-serif;
                    font-weight: 500;
                    font-size: 0.75rem;
                    line-height: 16px;
                    color: #183C32;
                ">
                    <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                        <path d="M15 7.5C15 11.25 9 15.75 9 15.75C9 15.75 3 11.25 3 7.5C3 5.9087 3.63214 4.38258 4.75736 3.25736C5.88258 2.13214 7.4087 1.5 9 1.5C10.5913 1.5 12.1174 2.13214 13.2426 3.25736C14.3679 4.38258 15 5.9087 15 7.5Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#0C7155"/>
                <path d="M10.875 7.5C10.875 8.53553 10.0355 9.375 9 9.375C7.96447 9.375 7.125 8.53553 7.125 7.5C7.125 6.46447 7.96447 5.625 9 5.625C10.0355 5.625 10.875 6.46447 10.875 7.5Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#0C7155"/>
                    </svg>
                    <span>$[properties.address]</span>
                </div>

                <div style="
                    margin-top: 3px;
                    font-family: 'Onest', sans-serif;
                    font-weight: 500;
                    font-size: 1.063rem;
                    line-height: 22px;
                    color: #0C7155;
                ">
                    $[properties.price]
                </div>

            </div>
        `);

        // Создание карточек
        locations.forEach(item => {

            const placemark = new ymaps.Placemark(
                item.coords,
                {
                    address: item.address,
                    price: item.price
                },
                {
                    iconLayout: cardLayout,

                    // Позиционирование карточки
                    iconOffset: [-81, -65],

                    zIndex: 1000,
                    zIndexHover: 1000,

                    hasBalloon: false,
                    hasHint: false
                }
            );

            map.geoObjects.add(placemark);

        });

        // Показываем все карточки
        const bounds = map.geoObjects.getBounds();

        if (bounds) {
            map.setBounds(bounds, {
                checkZoomRange: true,
                zoomMargin: 80
            });
        }

    }

    ymaps.ready(init);

}

*/

window.addEventListener("DOMContentLoaded", function() {
  [].forEach.call( document.querySelectorAll('input[data-tel-input]'), function(input) {
    var keyCode;
    function mask(event) {
      event.keyCode && (keyCode = event.keyCode);
      var pos = this.selectionStart;
      if (pos < 3) event.preventDefault();
      var matrix = "+7 (___) ___ ____",
          i = 0,
          def = matrix.replace(/\D/g, ""),
          val = this.value.replace(/\D/g, ""),
          new_value = matrix.replace(/[_\d]/g, function(a) {
              return i < val.length ? val.charAt(i++) : a
          });
      i = new_value.indexOf("_");
      if (i != -1) {
          i < 5 && (i = 3);
          new_value = new_value.slice(0, i)
      }
      var reg = matrix.substr(0, this.value.length).replace(/_+/g,
          function(a) {
              return "\\d{1," + a.length + "}"
          }).replace(/[+()]/g, "\\$&");
      reg = new RegExp("^" + reg + "$");
      if (!reg.test(this.value) || this.value.length < 5 || keyCode > 47 && keyCode < 58) {
        this.value = new_value;
      }
      if (event.type == "blur" && this.value.length < 5) {
        this.value = "";
      }
    }

    input.addEventListener("input", mask, false);
    input.addEventListener("focus", mask, false);
    input.addEventListener("blur", mask, false);
    input.addEventListener("keydown", mask, false);
  });
});

(function () {
    const mapSelector = '.conveniencesec_mainpage_content_main_map';
    function initAllMaps() {

        const containers = document.querySelectorAll(mapSelector);
        
const cardLayout = ymaps.templateLayoutFactory.createClass(`
    <a class="map_target" href="department_item.html" style="
        display: block;
        width: 192px;
        box-sizing: border-box;
        background: #FFFFFF;
        border: 1px solid #E5E8E5;
        border-radius: 12px;
        padding: 12px 9px;
        font-family: 'Onest', sans-serif;
        box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        white-space: nowrap;
        text-decoration: none;
        color: inherit;
        cursor: pointer;
        pointer-events: auto;
    ">
        <div style="
            display: flex;
            align-items: center;
            gap: 5px;
            font-weight: 500;
            font-size: 0.75rem;
            line-height: 16px;
            color: #183C32;
        ">
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                <path d="M15 7.5C15 11.25 9 15.75 9 15.75C9 15.75 3 11.25 3 7.5C3 5.9087 3.63214 4.38258 4.75736 3.25736 5.88258 2.13214 7.4087 1.5 9 1.5 10.5913 1.5 12.1174 2.13214 13.2426 3.25736 14.3679 4.38258 15 5.9087 15 7.5Z"
                stroke="#0C7155" stroke-width="1.5" fill="#FAF9F5"/>
                <circle cx="9" cy="7.5" r="1.875" stroke="#0C7155" stroke-width="1.5"/>
            </svg>
            <span>$[properties.address]</span>
        </div>

        <div style="
            margin-top: 3px;
            font-family: 'Onest', sans-serif;
            font-weight: 500;
            font-size: 1.063rem;
            line-height: 22px;
            color: #0C7155;
        ">
            $[properties.price]
        </div>
    </a>
`);


        const locations = [
    {
        address: 'Согласия, 44',
        coords: [54.749609, 20.487699],
        price: '5250 ₽/г',
        link: 'department_item.html'
    },
    {
        address: 'Дадаева, 63',
        coords: [54.729813, 20.542512],
        price: '5250 ₽/г',
        link: 'department_item2.html'
    },
    {
        address: 'Ул. Громовой, 40-50',
        coords: [54.670244, 20.500272],
        price: '5250 ₽/г',
        link: 'department_item3.html'
    },
    {
        address: 'Аксакова, 137',
        coords: [54.711244, 20.586305],
        price: '5250 ₽/г',
        link: 'department_item4.html'
    },
    {
        address: 'Гусев',
        coords: [54.591496, 22.199410],
        price: '5250 ₽/г',
        link: 'department_item5.html'
    }
];

        containers.forEach(container => {

            const mapElement = container.querySelector('.map') || container;

            if (container._ymapsInstance) return;

            const map = new ymaps.Map(mapElement, {
                center: [54.710325, 20.510053],
                zoom: 10,
                controls: [
                    'zoomControl',
                    'geolocationControl',
                    'fullscreenControl',
                    'typeSelector'
                ]
            }, {
                suppressMapOpenBlock: true
            });

            
locations.forEach(item => {

    const placemark = new ymaps.Placemark(
        item.coords,
        {
            address: item.address,
            price: item.price
        },
        {
            iconLayout: cardLayout,
            iconOffset: [-81, -65],
            iconShape: {
                type: 'Rectangle',
                coordinates: [
                    [0, 0],
                    [192, 70]
                ]
            },
            interactivityModel: 'default#opaque',
            cursor: 'pointer',
            zIndex: 1000,
            hasBalloon: false,
            hasHint: false
        }
    );

    // Переход по клику
    placemark.events.add('click', function () {
    window.location.href = item.link;
});

    // Поднимаем карточку при наведении
    placemark.events.add('mouseenter', function () {
        placemark.options.set('zIndex', 100000);
        placemark.options.set('zIndexHover', 100000);
    });

    // Возвращаем обычный слой
    placemark.events.add('mouseleave', function () {
        placemark.options.set('zIndex', 1000);
        placemark.options.set('zIndexHover', 1000);
    });

    map.geoObjects.add(placemark);

});


            const bounds = map.geoObjects.getBounds();

            if (bounds) {
                map.setBounds(bounds, {
                    checkZoomRange: true,
                    zoomMargin: 80
                });
            }

            container._ymapsInstance = map;

        });

    }

    if (typeof ymaps !== 'undefined') {
        ymaps.ready(initAllMaps);
    }

})();




/*==========МОДАЛКА ЧТО ХОТИТЕ ОЦЕНИТЬ================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal');
    const overlay = modal.querySelector('.order-modal__overlay');
    const closeButton = modal.querySelector('.order-modal__close');
    const orderButtons = document.querySelectorAll('.order');
    function openModal() {
        modal.classList.add('is-open');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА ГДЕ ИСКАТЬ ОТДЕЛЕНИЕ================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal2');
    const overlay = modal.querySelector('.order-modal2__overlay');
    const closeButton = modal.querySelector('.order-modal2__close');
    const orderButtons = document.querySelectorAll('.dep_btn');
    function openModal() {
        modal.classList.add('is-open2');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open2');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});



/*==========МОДАЛКА ОТДЕЛЕНИЯ КАЛИНИНГРАД================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal3');
    const overlay = modal.querySelector('.order-modal3__overlay');
    const closeButton = modal.querySelector('.order-modal3__close');
    const orderButtons = document.querySelectorAll('.kal_btn');
    function openModal() {
        modal.classList.add('is-open3');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open3');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА ОТДЕЛЕНИЯ В ОБЛАСТИ================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal4');
    const overlay = modal.querySelector('.order-modal4__overlay');
    const closeButton = modal.querySelector('.order-modal4__close');
    const orderButtons = document.querySelectorAll('.others_btn');
    function openModal() {
        modal.classList.add('is-open4');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open4');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА ТЕЛЕФОНЫ ОТДЕЛЕНИЙ================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal5');
    const overlay = modal.querySelector('.order-modal5__overlay');
    const closeButton = modal.querySelector('.order-modal5__close');
    const orderButtons = document.querySelectorAll('.modal_phones_btn');
    function openModal() {
        modal.classList.add('is-open5');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open5');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА СВЯЗЬ================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal6');
    const overlay = modal.querySelector('.order-modal6__overlay');
    const closeButton = modal.querySelector('.order-modal6__close');
    const orderButtons = document.querySelectorAll('.modal_header_contact_btn');
    function openModal() {
        modal.classList.add('is-open6');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open6');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА ОТДЕЛЕНИЯ КАРТА================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal7');
    const overlay = modal.querySelector('.order-modal7__overlay');
    const closeButton = modal.querySelector('.order-modal7__close');
    const orderButtons = document.querySelectorAll('.modal_map_btn');
    function openModal() {
        modal.classList.add('is-open7');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open7');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});



/*==========МОДАЛКА УСЛУГИ================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal8');
    const overlay = modal.querySelector('.order-modal8__overlay');
    const closeButton = modal.querySelector('.order-modal8__close');
    const orderButtons = document.querySelectorAll('.services_btn');
    function openModal() {
        modal.classList.add('is-open8');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open8');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА МЕНЮ================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal9');
    const overlay = modal.querySelector('.order-modal9__overlay');
    const closeButton = modal.querySelector('.order-modal9__close');
    const orderButtons = document.querySelectorAll('.modal_menu_btn');
    function openModal() {
        modal.classList.add('is-open9');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open9');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА С ВАМИ СВЯЖЕТСЯ СПЕЦИАЛИСТ================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal10');
    const overlay = modal.querySelector('.order-modal10__overlay');
    const closeButton = modal.querySelector('.order-modal10__close');
    const orderButtons = document.querySelectorAll('.modal_spec_btn');
    function openModal() {
        modal.classList.add('is-open10');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open10');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА ОЦЕНКА ТЕХНИКИ================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal11');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal11__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal11__close');
    const orderButtons = document.querySelectorAll('.modal_technique1');

    function openModal() {
        modal.classList.add('is-open11');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open11');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});



/*==========МОДАЛКА ОЦЕНКА ТЕХНИКИ 2================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal12');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal12__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal12__close');
    const orderButtons = document.querySelectorAll('.modal_technique2');

    function openModal() {
        modal.classList.add('is-open12');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open12');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА ОЦЕНКА ТЕХНИКИ 2-2================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal12-2');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal12-2__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal12-2__close');
    const orderButtons = document.querySelectorAll('.modal_technique2-2');

    function openModal() {
        modal.classList.add('is-open12-2');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open12-2');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});




/*==========МОДАЛКА ОЦЕНКА ТЕХНИКИ 2-3================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal12-3');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal12-3__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal12-3__close');
    const orderButtons = document.querySelectorAll('.modal_technique2-3');

    function openModal() {
        modal.classList.add('is-open12-3');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open12-3');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});




/*==========МОДАЛКА ОЦЕНКА ТЕХНИКИ 2-4================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal12-4');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal12-4__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal12-4__close');
    const orderButtons = document.querySelectorAll('.modal_technique2-4');

    function openModal() {
        modal.classList.add('is-open12-4');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open12-4');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});



/*==========МОДАЛКА ОЦЕНКА ТЕХНИКИ 3================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal13');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal13__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal13__close');
    const orderButtons = document.querySelectorAll('.modal_technique3');

    function openModal() {
        modal.classList.add('is-open13');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open13');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА ОЦЕНКА ТЕХНИКИ 3-2================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal13-2');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal13-2__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal13-2__close');
    const orderButtons = document.querySelectorAll('.modal_technique3-2');

    function openModal() {
        modal.classList.add('is-open13-2');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open13-2');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});


/*==========МОДАЛКА ОЦЕНКА ТЕХНИКИ 3-3================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal13-3');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal13-3__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal13-3__close');
    const orderButtons = document.querySelectorAll('.modal_technique3-3');

    function openModal() {
        modal.classList.add('is-open13-3');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open13-3');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});



/*==========МОДАЛКА ОЦЕНКА ТЕХНИКИ 3-4================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal13-4');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal13-4__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal13-4__close');
    const orderButtons = document.querySelectorAll('.modal_technique3-4');

    function openModal() {
        modal.classList.add('is-open13-4');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open13-4');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});



/*==========МОДАЛКА ОЦЕНКА ЗОЛОТА 4================*/


document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal14');

    if (!modal) return;

    const overlay = modal.querySelector('.order-modal14__overlay');
    const closeButtons = modal.querySelectorAll('.order-modal14__close');
    const orderButtons = document.querySelectorAll('.modal_gold4');

    function openModal() {
        modal.classList.add('is-open14');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        modal.classList.remove('is-open14');
        document.body.classList.remove('modal-open');
    }

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal();
        });
    });

    if (overlay) {
        overlay.addEventListener('click', function () {
            closeModal();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});



/*==========МОДАЛКА ВИДЖЕТ================*/

document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('orderModal0');
    const overlay = modal.querySelector('.order-modal0__overlay');
    const closeButton = modal.querySelector('.order-modal0__close');
    const orderButtons = document.querySelectorAll('.widget');
    function openModal() {
        modal.classList.add('is-open0');
        document.body.classList.add('modal-open');
    }
    function closeModal() {
        modal.classList.remove('is-open0');
        document.body.classList.remove('modal-open');
    }
    orderButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            openModal();
        });
    });
    closeButton.addEventListener('click', function () {
        closeModal();
    });
    overlay.addEventListener('click', function () {
        closeModal();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});



document.addEventListener('DOMContentLoaded', function () {
    const weightInput = document.querySelector('.modal_content_gold .weight');
    const priceElement = document.querySelector('.modal_content_gold .price');
    const totalElement = document.querySelector('.modal_content_gold .total');
    const warning = document.querySelector('.modal_content_gold .gold_warning');

    if (!weightInput || !priceElement || !totalElement) return;

    const price = Number(
        priceElement.textContent.replace(/\s/g, '').replace(',', '.')
    );

    function calculateTotal() {
        // Оставляем только цифры
        weightInput.value = weightInput.value.replace(/\D/g, '');

        const weight = Number(weightInput.value);

        // Пустое поле
        if (!weightInput.value) {
            totalElement.textContent = '—';

            if (warning) warning.style.display = 'flex';
            return;
        }

        // Проверка на ноль
        if (weight === 0) {
            totalElement.textContent = '—';

            if (warning) warning.style.display = 'flex';
            return;
        }

        // Скрываем предупреждение
        if (warning) warning.style.display = 'flex';

        // Пересчитываем сумму
        const total = weight * price;

        totalElement.textContent = Math.round(total).toLocaleString('ru-RU');
    }

    weightInput.addEventListener('input', calculateTotal);
});

