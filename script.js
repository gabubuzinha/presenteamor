function iniciarLivro() {

    const paper = document.getElementById("paper");
    const prev = document.getElementById("prev");
    const next = document.getElementById("next");
    const jump = document.getElementById("jump");
    const counter = document.getElementById("counter");
    const progress = document.getElementById("progress");

    const smaller = document.getElementById("smaller");
    const larger = document.getElementById("larger");

    if (typeof pages === "undefined" ||
        !Array.isArray(pages) ||
        pages.length === 0) {

        paper.innerHTML = `
            <div class="content">
                <h2>Não foi possível carregar a história.</h2>
                <p>
                    Confira se o arquivo historia.js
                    está dentro da pasta js.
                </p>
            </div>
        `;

        console.error("Arquivo historia.js não carregado.");
        return;
    }

    let current = 0;
    let busy = false;
    let fontSize = 18;
    let touch = null;

    // DECORAÇÕES PADRÃO

    const sprig = `
        <svg viewBox="0 0 80 100"
            fill="none"
            stroke="currentColor"
            stroke-width="1.2"
            aria-hidden="true">

            <path d="
                M5 95Q8 33 65 8
                M11 61Q23 47 45 43
                M19 43Q21 23 15 13
                M29 29Q49 28 57 21
                M11 78Q24 67 42 68
            "/>

            <path d="
                M15 13Q7 24 19 43Q26 22 15 13Z
                M45 43Q36 32 11 61Q36 58 45 43Z
                M57 21Q49 12 29 29Q49 31 57 21Z
                M42 68Q29 61 11 78Q32 82 42 68Z
                M65 8Q55 4 45 20Q59 20 65 8Z
            "
                fill="currentColor"
                fill-opacity=".23"
            />

            <circle cx="29" cy="19" r="3"/>
            <circle cx="53" cy="38" r="2"/>
            <circle cx="8" cy="38" r="2"/>

        </svg>
    `;

    const cornerHTML = `
        <span class="corner a">${sprig}</span>
        <span class="corner b">${sprig}</span>
    `;

    const ornament = `
        <div class="ornament" aria-hidden="true">
            <svg viewBox="0 0 40 22"
                fill="none"
                stroke="currentColor"
                stroke-width="1">
                <path d="
                    M20 2Q11 10 20 20Q29 10 20 2Z
                    M20 14Q10 3 2 8Q8 18 20 14Z
                    M20 14Q30 3 38 8Q32 18 20 14Z
                "/>
            </svg>
        </div>
    `;

    // EMBLEMA DA CAPA

    const moon = `
        <svg class="cover-moon"
            width="160"
            height="160"
            viewBox="0 0 250 240"
            fill="none"
            stroke="currentColor"
            stroke-width="1.2"
            aria-hidden="true">

            <circle cx="125" cy="110" r="99"
                stroke-dasharray="1 5"
                opacity=".7"/>

            <circle cx="125" cy="110" r="91"
                opacity=".5"/>

            <path d="
                M153 37A76 76 0 1 0 190 146
                70 70 0 0 1 153 37Z
            "
                fill="#e9c98b"
                fill-opacity=".12"
                stroke-width="1.8"
            />

            <g fill="#e9c98b">

                <path d="
                    M184 45l2 7 7 2-7 2-2 7
                    -2-7-7-2 7-2Z
                "/>

                <path d="
                    M201 85l2 5 5 2-5 2-2 5
                    -2-5-5-2 5-2Z
                "/>

                <path d="
                    M105 22l1 4 4 1-4 1-1 4
                    -1-4-4-1 4-1Z
                "/>

                <circle cx="172" cy="104" r="1.5"/>
                <circle cx="213" cy="116" r="1.5"/>

            </g>

            <g stroke-linecap="round">

                <path d="
                    M125 222Q112 158 62 107
                    M125 222Q143 156 191 116
                    M119 203Q77 183 55 144
                    M132 201Q172 182 201 151
                    M111 187Q107 159 110 135
                    M139 185Q142 155 151 137
                "/>

                <path d="
                    M97 176Q70 163 73 148
                    Q93 149 97 176Z

                    M106 191Q76 192 65 174
                    Q92 173 106 191Z

                    M149 179Q168 151 181 158
                    Q181 175 149 179Z

                    M139 196Q163 181 183 187
                    Q172 204 139 196Z

                    M79 134Q63 134 57 119
                    Q74 118 79 134Z
                "
                    fill="#e9c98b"
                    fill-opacity=".25"
                />

                <g fill="#c98578" fill-opacity=".85">

                    <path d="
                        M62 107C40 101 38 82 51 84
                        C51 69 72 73 74 89
                        C91 81 99 103 78 111
                        Q69 118 62 107Z
                    "/>

                    <path d="
                        M191 116C173 115 167 99 181 96
                        C180 82 198 81 203 96
                        C217 91 223 110 205 120
                        Q198 125 191 116Z
                    "/>

                    <path d="
                        M110 135C95 132 93 117 104 119
                        C105 105 121 109 121 123
                        C135 121 135 137 119 140Z
                    "/>

                    <path d="
                        M151 137C137 134 136 119 147 121
                        C148 108 164 111 162 125
                        C176 122 175 139 159 142Z
                    "/>

                </g>

                <circle cx="65" cy="101" r="4"
                    fill="#4a4b3c"/>

                <circle cx="195" cy="110" r="3.5"
                    fill="#4a4b3c"/>

                <circle cx="113" cy="132" r="3"
                    fill="#4a4b3c"/>

                <circle cx="154" cy="134" r="3"
                    fill="#4a4b3c"/>

            </g>

        </svg>
    `;

    const titleOrnament = `
        <svg class="title-ornament"
            viewBox="0 0 180 18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.2"
            aria-hidden="true">

            <path d="
                M5 9H55
                M125 9H175
                M90 2Q80 9 90 16Q100 9 90 2Z
                M90 11Q78 2 65 6Q74 14 90 11Z
                M90 11Q102 2 115 6Q106 14 90 11Z
            "/>
        </svg>
    `;

    // SELETOR DE PÁGINAS

    jump.replaceChildren();

    pages.forEach((page, index) => {

        const option = document.createElement("option");

        option.value = index;

        let name = page.title;

        if (page.kind === "cover") {
            name = "Capa";
        }

        if (page.kind === "dedication") {
            name = "Dedicatória";
        }

        option.textContent = `${index + 1} · ${name}`;

        jump.appendChild(option);
    });

    // RENDERIZAÇÃO

    function render() {

        const page = pages[current];

        paper.className = "paper";

        if (page.kind) {
            paper.classList.add(page.kind);
        }

        paper.replaceChildren();

        const content = document.createElement("div");
        content.className = "content";

        content.insertAdjacentHTML("afterbegin", cornerHTML);

        paper.appendChild(content);

        // CAPA
        if (page.kind === "cover") {

            content.insertAdjacentHTML("beforeend", `
                <div class="cover-illustration" aria-hidden="true">

                    <div class="cover-vine cover-vine-top"></div>
                    <div class="cover-vine cover-vine-bottom"></div>

                    <div class="arch-ruin">
                        <div class="arch-leaves"></div>
                    </div>

                    <div class="secret-gate">
                        <div class="gate-step"></div>
                    </div>

                    <div class="garden-cluster garden-left">
                        <span class="flower poppy"></span>
                        <span class="flower poppy small"></span>
                        <span class="flower poppy tiny"></span>
                        <span class="flower blossom"></span>
                        <span class="flower blossom small"></span>
                    </div>

                    <div class="garden-cluster garden-right">
                        <span class="flower blossom"></span>
                        <span class="flower blossom small"></span>
                        <span class="flower blossom small"></span>
                        <span class="flower poppy tiny"></span>
                        <span class="flower blossom small"></span>
                    </div>

                </div>

                <div class="cover-emblem">
                    ${moon}
                </div>

                <div class="cover-label">
                    Um conto de Melina e Diana
                </div>

                <h1>
                    Onde a Lua<br>Floresce
                </h1>

                ${titleOrnament}

                <div class="subtitle">
                    Existem flores que passam a vida
                    inteira procurando pelo sol, sem
                    imaginar que, em algum lugar do
                    mundo, há uma lua esperando para
                    amá-las.
                </div>

                <div class="names">
                    Melina &amp; Diana
                </div>

                <button class="start" type="button">
                    Abrir o livro ♡
                </button>
            `);

            const start = content.querySelector(".start");

            start.addEventListener("click", () => {
                go(1);
            });

        } else {

            const header = document.createElement("header");
            header.className = "page-head";

            const chapterName = page.kind === "dedication"
                ? "Uma página só nossa"
                : "Capítulo " + String(current).padStart(2, "0");

            header.innerHTML = `
                <div class="chapter-no">
                    ${chapterName}
                </div>
                ${ornament}
            `;

            const title = document.createElement("h1");
            title.textContent = page.title;
            header.appendChild(title);

            content.appendChild(header);

            if (page.image) {
                const img = document.createElement("img");

                img.className = "art";
                img.src = page.image;
                img.alt = page.imageAlt || "";

                img.addEventListener("error", () => {
                    img.remove();
                });

                content.appendChild(img);
            }

            const story = document.createElement("div");
            story.className = "story";

            const paragraphs = page.text
                .trim()
                .split(/\n\s*\n/);

            paragraphs.forEach((paragraph, index) => {

                const line = document.createElement("p");
                line.textContent = paragraph;

                if (paragraph.startsWith("—")) {
                    line.classList.add("dialogue");
                }

                if (
                    (
                        page.kind === "dedication" &&
                        index >= paragraphs.length - 2
                    ) ||
                    paragraph === "Fim."
                ) {
                    line.classList.add("sign");
                }

                story.appendChild(line);
            });

            content.appendChild(story);

            const folio = document.createElement("div");
            folio.className = "folio";
            folio.textContent = `✧ ${current + 1} ✧`;

            content.appendChild(folio);
        }

        paper.scrollTop = 0;

        paper.setAttribute(
            "aria-label",
            `Página ${current + 1}: ${page.title}`
        );

        counter.textContent =
            `Página ${current + 1} de ${pages.length}`;

        jump.value = current;
        prev.disabled = current === 0 || busy;
        next.disabled = current === pages.length - 1 || busy;
        jump.disabled = busy;

        progress.style.width =
            `${100 * (current + 1) / pages.length}%`;
    }

    // VIRAR PÁGINAS

    function go(pageNumber) {

        if (
            busy ||
            !Number.isInteger(pageNumber) ||
            pageNumber === current ||
            pageNumber < 0 ||
            pageNumber >= pages.length
        ) {
            return;
        }

        busy = true;

        prev.disabled = true;
        next.disabled = true;
        jump.disabled = true;

        const direction = pageNumber > current
            ? "next"
            : "prev";

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
            current = pageNumber;
            busy = false;
            render();
            return;
        }

        paper.classList.add("turn-" + direction);

        setTimeout(() => {

            current = pageNumber;
            render();

            paper.classList.add("arrive-" + direction);

            setTimeout(() => {

                paper.classList.remove("arrive-" + direction);

                busy = false;
                prev.disabled = current === 0;
                next.disabled = current === pages.length - 1;
                jump.disabled = false;

            }, 340);

        }, 280);
    }

    // BOTÕES

    prev.addEventListener("click", () => {
        go(current - 1);
    });

    next.addEventListener("click", () => {
        go(current + 1);
    });

    jump.addEventListener("change", () => {
        go(Number(jump.value));
    });

    // TECLADO

    document.addEventListener("keydown", (event) => {

        if (event.target.matches("select, input, textarea")) {
            return;
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            go(current + 1);
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            go(current - 1);
        }
    });

    // TOUCH

    paper.addEventListener("touchstart", (event) => {

        if (event.touches.length === 1) {
            touch = {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY
            };
        } else {
            touch = null;
        }

    }, { passive: true });

    paper.addEventListener("touchcancel", () => {
        touch = null;
    }, { passive: true });

    paper.addEventListener("touchend", (event) => {

        if (!touch) {
            return;
        }

        const dx =
            event.changedTouches[0].clientX - touch.x;

        const dy =
            event.changedTouches[0].clientY - touch.y;

        touch = null;

        if (
            Math.abs(dx) > 55 &&
            Math.abs(dx) > Math.abs(dy) * 1.5
        ) {
            go(current + (dx < 0 ? 1 : -1));
        }

    }, { passive: true });

    // TAMANHO DA FONTE

    function changeFont(delta) {

        fontSize = Math.max(
            14,
            Math.min(25, fontSize + delta)
        );

        document.documentElement.style.setProperty(
            "--size",
            fontSize + "px"
        );

        smaller.disabled = fontSize === 14;
        larger.disabled = fontSize === 25;
    }

    smaller.addEventListener("click", () => {
        changeFont(-1);
    });

    larger.addEventListener("click", () => {
        changeFont(1);
    });

    render();
}

// EXECUTAR APÓS O HTML

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        iniciarLivro
    );
} else {
    iniciarLivro();
}