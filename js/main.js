if (document.querySelector('.conveniencesec_mainpage_content_main_map')) {

function init() {
    const coords = [54.710325, 20.510053];

    const map = new ymaps.Map('map', {
        center: coords,
        zoom: 17,
        controls: [
          'zoomControl',
    'geolocationControl',
    'fullscreenControl',
    'typeSelector'
        ] // отключаем стандартные контролы
    }, {
        suppressMapOpenBlock: true
    });

    var svgIcon = `
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15 7.5C15 11.25 9 15.75 9 15.75C9 15.75 3 11.25 3 7.5C3 5.9087 3.63214 4.38258 4.75736 3.25736C5.88258 2.13214 7.4087 1.5 9 1.5C10.5913 1.5 12.1174 2.13214 13.2426 3.25736C14.3679 4.38258 15 5.9087 15 7.5Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#0C7155" fill="#FAF9F5"/>
<path d="M10.875 7.5C10.875 8.53553 10.0355 9.375 9 9.375C7.96447 9.375 7.125 8.53553 7.125 7.5C7.125 6.46447 7.96447 5.625 9 5.625C10.0355 5.625 10.875 6.46447 10.875 7.5Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#0C7155"/>
</svg>

    `;

    var placemark = new ymaps.Placemark(
        coords,
        {
            
        },
        {
            iconLayout: 'default#imageWithContent',
            iconImageHref: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgIcon),
            iconImageSize: [54, 68],
            iconImageOffset: [-17.5, -45],
            iconContentOffset: [135, 5],
            iconContentLayout: ymaps.templateLayoutFactory.createClass(
                '<div style="\
                    display:inline-block;\
                    background:#ffffff;\
                    padding:6px 10px;\
                    border-radius:6px;\
                    font-size:13px;\
                    font-weight:500;\
                    white-space:nowrap;\
                    box-shadow:0 2px 6px rgba(0,0,0,0.2);\
                    border:1px solid rgba(0,0,0,0.1);\
                    transform:translateX(-50%);\
                ">\
                    $[properties.iconContent]\
                </div>'
            )
        }
    );

    map.geoObjects.add(placemark);

    
}

ymaps.ready(init);

}