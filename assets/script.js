document.addEventListener('DOMContentLoaded', () => {
    // Translations
    const translations = {
        uk: {
            nav_home: 'Головна',
            nav_about: 'Про нас',
            nav_services: 'Меню',
            nav_gallery: 'Галерея',
            nav_contacts: 'Контакти',
            hero_badge: 'Бердичів • вул. Вінницька, 53',
            hero_title: 'Затишна кав’ярня CAFEIN у Бердичеві',
            hero_subtitle: 'Сучасний і приємний простір для відпочинку. Класичні кавові напої, авторські варіації та смаколики із собою.',
            btn_menu: 'Переглянути меню',
            btn_contacts: 'Знайти нас',
            features_title: 'Чому обирають CAFEIN',
            features_subtitle: 'Ми дбаємо про якість кожного зерна та атмосферу закладу',
            feat_1_title: 'Добірна кава',
            feat_1_desc: 'Еспресо, капучино, лате, флет-вайт та авторські напої найвищої якості.',
            feat_2_title: 'Затишна атмосфера',
            feat_2_desc: 'Ідеальне місце для ранкової зупинки, дружніх зустрічей чи спокійного відпочинку.',
            feat_3_title: 'Зручне розташування',
            feat_3_desc: 'Знаходимося у центрі міста за адресою вул. Вінницька, 53. Можливість взяти каву із собою.',
            cta_title: 'Завітайте до нас на чашку улюбленого напою',
            cta_hours: 'Працюємо щодня: Пн-Нд: 08:00 - 21:00',
            cta_btn: 'Контакти та карта',
            footer_desc: 'Сучасна кав’ярня у Бердичеві.',
            footer_nav_title: 'Навігація',
            footer_contacts_title: 'Контакти',
            footer_hours: 'Пн-Нд: 08:00 - 21:00',
            rights: 'Усі права захищені.',
            about_page_title: 'Про кав’ярню CAFEIN',
            about_page_subtitle: 'Ваш затишний простір для відпочинку у Бердичеві',
            about_heading: 'Сучасний простір для кожного гостя',
            about_p1: 'Кав’ярня CAFEIN — це сучасний і приємний простір для відпочинку у місті Бердичів, розташований за адресою вулиця Вінницька, 53. Заклад пропонує широкий асортимент класичних кавових напоїв, авторських варіацій, ароматного чаю, а також смаколиків і можливості взяти каву із собою.',
            about_p2: 'Це ідеальне місце для ранкової зупинки перед роботою, дружніх зустрічей за чашкою улюбленого капучино чи лате, а також для спокійного проведення часу в затишній атмосфері. Команда закладу дбає про високу якість зерен та кожного приготованого напою.',
            about_p3: 'Завдяки зручному розташуванню та гостинній атмосфері кав\'ярня здобула популярність серед мешканців та гостей міста. Тут кожен знайде напій до душі — від бадьöрого еспресо до ніжного флет-вайту чи солодкого мокачино.',
            menu_page_title: 'Наше меню',
            menu_page_subtitle: 'Класичні напої та авторські варіації приготовані з любов\'ю',
            category_drinks: 'Напої',
            item_espresso: 'Еспресо',
            desc_espresso: 'Класична міцна кава',
            item_americano: 'Американо',
            desc_americano: 'Еспресо з додаванням гарячої води',
            item_cappuccino: 'Капучино',
            desc_cappuccino: 'Еспресо з ніжною молочною піною',
            item_latte: 'Лате',
            desc_latte: 'М\'який кавово-молочний напій',
            item_flatwhite: 'Флет-вайт',
            desc_flatwhite: 'Подвійна порція еспресо з молоком',
            item_icedlatte: 'Айс Лате',
            desc_icedlatte: 'Освіжаючий холодний лате',
            item_mocachino: 'Мокачино',
            desc_mocachino: 'Кава з шоколадом та молоком',
            item_cocoa: 'Какао',
            desc_cocoa: 'Ароматний теплий шоколадний напій',
            gallery_page_title: 'Фотогалерея',
            gallery_page_subtitle: 'Атмосфера, напої та затишні моменти у CAFEIN',
            contacts_page_title: 'Контакти',
            contacts_page_subtitle: 'Чекаємо на вас у гості щодня',
            contacts_visit_title: 'Чекаємо на вас',
            label_address: 'Адреса:',
            label_hours: 'Графік роботи:',
            label_socials: 'Соціальні мережі:',
            hours_val: 'Пн-Нд: 08:00 - 21:00',
            btn_gmaps: 'Відкрити в Google Maps',
            map_info_title: 'Місце розташування'
        },
        ru: {
            nav_home: 'Главная',
            nav_about: 'О нас',
            nav_services: 'Меню',
            nav_gallery: 'Галерея',
            nav_contacts: 'Контакты',
            hero_badge: 'Бердичев • ул. Винницкая, 53',
            hero_title: 'Уютная кофейня CAFEIN в Бердичеве',
            hero_subtitle: 'Современное и приятное пространство для отдыха. Классические кофейные напитки, авторские вариации и сладости с собой.',
            btn_menu: 'Посмотреть меню',
            btn_contacts: 'Найти нас',
            features_title: 'Почему выбирают CAFEIN',
            features_subtitle: 'Мы заботимся о качестве каждого зерна и атмосфере заведения',
            feat_1_title: 'Отборный кофе',
            feat_1_desc: 'Эспрессо, капучино, латте, флэт-вайт и авторские напитки высочайшего качества.',
            feat_2_title: 'Уютная атмосфера',
            feat_2_desc: 'Идеальное место для утренней остановки, дружеских встреч или спокойного отдыха.',
            feat_3_title: 'Удобное расположение',
            feat_3_desc: 'Находимся в центре города по адресу ул. Винницкая, 53. Возможность взять кофе с собой.',
            cta_title: 'Загляните к нам на чашку любимого напитка',
            cta_hours: 'Работаем ежедневно: Пн-Вс: 08:00 - 21:00',
            cta_btn: 'Контакты и карта',
            footer_desc: 'Современная кофейня в Бердичеве.',
            footer_nav_title: 'Навигация',
            footer_contacts_title: 'Контакты',
            footer_hours: 'Пн-Вс: 08:00 - 21:00',
            rights: 'Все права защищены.',
            about_page_title: 'О кофейне CAFEIN',
            about_page_subtitle: 'Ваше уютное пространство для отдыха в Бердичеве',
            about_heading: 'Современное пространство для каждого гостя',
            about_p1: 'Кофейня CAFEIN — это современное и приятное пространство для отдыха в городе Бердичев, расположенное по адресу улица Винницкая, 53. Заведение предлагает широкий ассортимент классических кофейных напитков, авторских вариаций, ароматного чая, а также сладостей и возможности взять кофе с собой.',
            about_p2: 'Это идеальное место для утренней остановки перед работой, дружеских встреч за чашкой любимого капучино или латте, а также для спокойного проведения времени в уютной атмосфере. Команда заведения заботится о высоком качестве зерен и каждого приготовленного напитка.',
            about_p3: 'Благодаря удобному расположению и гостеприимной атмосфере кофейня завоевала популярность среди жителей и гостей города. Здесь каждый найдет напиток по душе — от бодрящего эспрессо до нежного флэт-вайта или сладкого мокачино.',
            menu_page_title: 'Наше меню',
            menu_page_subtitle: 'Классические напитки и авторские вариации приготовлены с любовью',
            category_drinks: 'Напитки',
            item_espresso: 'Эспрессо',
            desc_espresso: 'Классический крепкий кофе',
            item_americano: 'Американо',
            desc_americano: 'Эспрессо с добавлением горячей воды',
            item_cappuccino: 'Капучино',
            desc_cappuccino: 'Эспрессо с нежной молочной пеной',
            item_latte: 'Латте',
            desc_latte: 'Мягкий кофейно-молочный напиток',
            item_flatwhite: 'Флэт-вайт',
            desc_flatwhite: 'Двойная порция эспрессо с молоком',
            item_icedlatte: 'Айс Латте',
            desc_icedlatte: 'Освежающий холодный латте',
            item_mocachino: 'Мокачино',
            desc_mocachino: 'Кофе с шоколадом и молоком',
            item_cocoa: 'Какао',
            desc_cocoa: 'Ароматный теплый шоколадный напиток',
            gallery_page_title: 'Фотогалерея',
            gallery_page_subtitle: 'Атмосфера, напитки и уютные моменты в CAFEIN',
            contacts_page_title: 'Контакты',
            contacts_page_subtitle: 'Ждем вас в гости ежедневно',
            contacts_visit_title: 'Ждем вас',
            label_address: 'Адрес:',
            label_hours: 'График работы:',
            label_socials: 'Социальные сети:',
            hours_val: 'Пн-Вс: 08:00 - 21:00',
            btn_gmaps: 'Открыть в Google Maps',
            map_info_title: 'Местоположение'
        },
        en: {
            nav_home: 'Home',
            nav_about: 'About Us',
            nav_services: 'Menu',
            nav_gallery: 'Gallery',
            nav_contacts: 'Contacts',
            hero_badge: 'Berdychiv • 53 Vynnytska St.',
            hero_title: 'Cozy CAFEIN Cafe in Berdychiv',
            hero_subtitle: 'A modern and pleasant space for relaxation. Classic coffee drinks, signature variations, and takeaway treats.',
            btn_menu: 'View Menu',
            btn_contacts: 'Find Us',
            features_title: 'Why Choose CAFEIN',
            features_subtitle: 'We care about the quality of every bean and the atmosphere of the place',
            feat_1_title: 'Selected Coffee',
            feat_1_desc: 'Espresso, cappuccino, latte, flat white, and signature drinks of the highest quality.',
            feat_2_title: 'Cozy Atmosphere',
            feat_2_desc: 'An ideal place for a morning stop before work, friendly meetings, or a peaceful time.',
            feat_3_title: 'Convenient Location',
            feat_3_desc: 'Located in the city center at 53 Vynnytska St. Takeaway coffee available.',
            cta_title: 'Visit us for a cup of your favorite drink',
            cta_hours: 'Open daily: Mon-Sun: 08:00 - 21:00',
            cta_btn: 'Contacts & Map',
            footer_desc: 'Modern cafe in Berdychiv.',
            footer_nav_title: 'Navigation',
            footer_contacts_title: 'Contacts',
            footer_hours: 'Mon-Sun: 08:00 - 21:00',
            rights: 'All rights reserved.',
            about_page_title: 'About CAFEIN Cafe',
            about_page_subtitle: 'Your cozy relaxation space in Berdychiv',
            about_heading: 'A modern space for every guest',
            about_p1: 'CAFEIN Cafe is a modern and pleasant space for relaxation in Berdychiv, located at 53 Vynnytska Street. The establishment offers a wide range of classic coffee drinks, signature variations, aromatic tea, as well as sweets and takeaway options.',
            about_p2: 'This is an ideal place for a morning stop before work, friendly meetings over a cup of your favorite cappuccino or latte, and for spending time in a cozy atmosphere. The team cares about the high quality of beans and every prepared drink.',
            about_p3: 'Thanks to its convenient location and welcoming atmosphere, the cafe has gained popularity among residents and guests of the city. Here everyone will find a drink to their liking — from invigorating espresso to tender flat white or sweet mocachino.',
            menu_page_title: 'Our Menu',
            menu_page_subtitle: 'Classic drinks and signature variations made with love',
            category_drinks: 'Drinks',
            item_espresso: 'Espresso',
            desc_espresso: 'Classic strong coffee',
            item_americano: 'Americano',
            desc_americano: 'Espresso with hot water',
            item_cappuccino: 'Cappuccino',
            desc_cappuccino: 'Espresso with delicate milk foam',
            item_latte: 'Latte',
            desc_latte: 'Smooth coffee and milk drink',
            item_flatwhite: 'Flat White',
            desc_flatwhite: 'Double shot of espresso with milk',
            item_icedlatte: 'Iced Latte',
            desc_icedlatte: 'Refreshing cold latte',
            item_mocachino: 'Mocachino',
            desc_mocachino: 'Coffee with chocolate and milk',
            item_cocoa: 'Cocoa',
            desc_cocoa: 'Aromatic warm chocolate drink',
            gallery_page_title: 'Photo Gallery',
            gallery_page_subtitle: 'Atmosphere, drinks, and cozy moments at CAFEIN',
            contacts_page_title: 'Contacts',
            contacts_page_subtitle: 'We look forward to seeing you every day',
            contacts_visit_title: 'Visit Us',
            label_address: 'Address:',
            label_hours: 'Working Hours:',
            label_socials: 'Social Media:',
            hours_val: 'Mon-Sun: 08:00 - 21:00',
            btn_gmaps: 'Open in Google Maps',
            map_info_title: 'Location'
        }
    };

    const setLanguage = (lang) => {
        if (!translations[lang]) return;
        localStorage.setItem('cafein_lang', lang);
        document.documentElement.lang = lang;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };

    // Init Language
    const savedLang = localStorage.getItem('cafein_lang') || 'uk';
    setLanguage(savedLang);

    // Language switch buttons event listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Mobile menu toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }
});