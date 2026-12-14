// Fechar o menu mobile após selecionar uma ligação

const navbarMenu = document.querySelector("#navbarMenu");

navbarMenu.querySelectorAll(".nav-link").forEach(function (link) {

    link.addEventListener("click", function (event) {

        if (window.innerWidth < 768 && navbarMenu.classList.contains("show")) {

            event.preventDefault();

            navbarMenu.addEventListener("hidden.bs.collapse", function () {
                link.click();
            }, { once: true });

            bootstrap.Collapse.getOrCreateInstance(navbarMenu, {
                toggle: false
            }).hide();

        }

    });

});

// Controlar a reprodução dos vídeos nas janelas

document.querySelectorAll(".project-modal").forEach(function (modal) {

    // Pausar os vídeos

    function pauseVideos() {

        modal.querySelectorAll("video").forEach(function (video) {
            video.pause();
        });

    }


    // Pausar ao mudar de separador

    modal.addEventListener("hide.bs.tab", pauseVideos);


    // Pausar e reiniciar os vídeos ao fechar o modal

    modal.addEventListener("hide.bs.modal", function () {

        pauseVideos();

        modal.querySelectorAll("video").forEach(function (video) {
            video.load();
        });

        modal.querySelectorAll(".video-play").forEach(function (playButton) {
            playButton.hidden = false;
        });

    });


    // Voltar ao primeiro separador

    modal.addEventListener("hidden.bs.modal", function () {

        const firstTab = modal.querySelector('[data-bs-toggle="pill"]');

        if (firstTab) {
            bootstrap.Tab.getOrCreateInstance(firstTab).show();
        }

    });

});


// Botão Play central

document.querySelectorAll(".video-player").forEach(function (player) {

    const video = player.querySelector("video");
    const playButton = player.querySelector(".video-play");

    playButton.addEventListener("click", function () {
        video.play().catch(function () {
            playButton.hidden = false;
        });
    });

    video.addEventListener("play", function () {
        playButton.hidden = true;
    });

    video.addEventListener("pause", function () {
        playButton.hidden = false;
    });

    video.addEventListener("ended", function () {
        playButton.hidden = false;
    });

});