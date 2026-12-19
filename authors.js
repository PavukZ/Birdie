// authors.js — справочник авторов фотографий
// Подключать в index.html ДО app.js.
// Каждый автор имеет уникальный id.
// В birds.js / mammals.js в photos[] указывается author: "<id>".

window.AUTHORS = {
    // Сергей Жгилёв — автор, приславший фото
    zhgilev: {
        id: "zhgilev",
        name: "Сергей Жгилёв",
        community: "Фотограф дикой природы: Сергей Жгилёв",
        url: "https://vk.ru/sergeyzhgilevfotowild",
        tag: "@sergeyzhgilevfotowild"
    },

    // Заглушка для фото из открытых источников / без подтверждённого автора.
    // Подпись для неё не рендерится (пустые name/community/url).
    unknown: {
        id: "unknown",
        name: "",
        community: "",
        url: "",
        tag: ""
    }

    // Пример добавления нового автора:
    // ivanov: {
    //     id: "ivanov",
    //     name: "Иван Иванов",
    //     community: "Иван Иванов · птицы",
    //     url: "https://example.com/ivanov",
    //     tag: "@ivanov"
    // }
};
