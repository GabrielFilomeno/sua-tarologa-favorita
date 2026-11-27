/*
 * Tradução do site (Português / Inglês)
 *
 * Como funciona:
 * - O texto em português fica direto no HTML (é o idioma padrão).
 * - Elementos com data-i18n="chave" recebem o texto em inglês do dicionário EN abaixo.
 * - Atributos (alt, aria-label, content...) usam data-i18n-attr="atributo:chave; outro:chave".
 * - Links do WhatsApp com data-i18n-wa="chave" trocam a mensagem pronta.
 * - Botões "Agendar esta Tiragem" e imagens do catálogo são traduzidos automaticamente.
 * - O idioma inicial vem do navegador (português -> PT, qualquer outro -> EN),
 *   e a escolha feita no botão PT/EN do menu fica salva no navegador da pessoa.
 *
 * Para mudar um texto em inglês, basta editar o dicionário EN.
 */
(function () {
    'use strict';

    const STORAGE_KEY = 'lang';
    const WHATSAPP_NUMBER = '5519986030317';

    const EN = {
        // Títulos da aba e descrições
        'meta.title.index': 'Your Favorite Tarot Reader - Pandora Bortolin',
        'meta.desc.index': 'Guide your heart through the cards. Discover the paths opening up for you with tarot readings full of clarity, warmth and intuition.',
        'meta.title.services': 'Types of Readings - Your Favorite Tarot Reader',
        'meta.desc.services': 'Explore the reading options: single questions, timed readings and themed spreads for love, career and more.',

        // Menu
        'nav.brand': 'Your Favorite Tarot Reader',
        'nav.menuOpen': 'Open menu',
        'nav.menuClose': 'Close menu',
        'nav.about': 'About',
        'nav.readings': 'Readings',
        'nav.faq': 'FAQ',
        'nav.book': 'Book a Reading',
        'nav.language': 'Language',

        // Hero (início)
        'hero.logoAlt': 'Your Favorite Tarot Reader emblem',
        'hero.eyebrow': 'Oracle &amp; Self-Discovery',
        'hero.title': 'Tarot Reader Pandora Bortolin',
        'hero.slogan': '"Guide your heart through the cards"',

        // Agende sua consulta
        'book.title': 'Book Your Reading',
        'book.text': 'Readings are done online, with all the care and privacy you deserve. Book your reading through WhatsApp, and feel free to check out my other social media too!',

        // Pagamento
        'payment.label': 'Payment methods',
        'payment.title': 'Payment methods:',
        'payment.national': 'Brazil: <strong>Pix</strong>',
        'payment.international': 'International: <strong>Wise and Revolut</strong>',

        // Sobre
        'about.title': 'About the Oracle',
        'about.p1': 'Welcome to my Tarot universe! Here, every card is a portal to self-discovery, guiding your heart with lightness, wisdom and sensitivity. My work is to be the bridge between you and the energies of the universe, bringing you messages with clarity, direction and warmth for your journey.',
        'about.p2': 'With care and intuition, let\'s uncover the paths opening up for you.',
        'about.cta': 'Explore the Types of Readings',

        // FAQ
        'faq.title': 'Frequently Asked Questions',
        'faq.q1': 'How does an online tarot reading work?',
        'faq.a1': 'Readings take place through audio or text messages in a safe and confidential space. I connect with your energy, shuffle the cards and explain each interpretation to you. Even after the reading is over, I\'m happy to answer any questions that come up later.',
        'faq.q2': 'Do I need to have a specific question?',
        'faq.a2': 'Not necessarily. I offer different formats to suit your needs: you can choose themed spreads (Love, Career, Family, etc.), ask single questions about specific matters, or book a timed reading to freely explore different areas of your life. What matters is finding the format that resonates with you right now.',
        'faq.cta2': 'See Reading Options',
        'faq.q3': 'Does tarot predict the future?',
        'faq.a3': 'Tarot is a guide, not a verdict. It shows tendencies, possibilities and advice based on your energy and your actions in the present. The future is always being built and it is in your hands; the oracle is here to light up the best paths ahead.',
        'faq.q4': 'Do I need to book in advance?',
        'faq.a4': 'Readings are done on a first-come, first-served basis, so there is no need to book in advance. Just keep in mind that I work Monday to Friday, from 9:00 AM to 6:00 PM (Brasília time, GMT-3).',
        'faq.q5': 'What are your working hours?',
        'faq.a5': 'Monday to Friday, from 9:00 AM to 6:00 PM (Brasília time, GMT-3). For more information, get in touch on WhatsApp.',
        'faq.q6': 'What payment methods do you accept?',
        'faq.a6': 'For payments within Brazil, payment is made via <strong>Pix</strong>. For international clients, I accept payments via <strong>Wise</strong> or <strong>Revolut</strong>. Payment instructions are sent on WhatsApp when you book.',

        // Depoimentos
        'testimonials.title': 'What My Clients Say',
        'testimonials.subtitle': '<i class="fas fa-magnifying-glass-plus"></i> Tap any testimonial to enlarge it',
        'testimonials.alt1': 'Client testimonial 1 (in Portuguese)',
        'testimonials.alt2': 'Client testimonial 2 (in Portuguese)',
        'testimonials.alt3': 'Client testimonial 3 (in Portuguese)',
        'testimonials.alt4': 'Client testimonial 4 (in Portuguese)',

        // Rodapé
        'footer.copy': '&copy; 2026 | Pandora Bortolin - Your Favorite Tarot Reader. All rights reserved.',

        // Página de leituras
        'services.eyebrow': 'Spread Catalog',
        'services.heroTitle': 'Types of Readings',
        'services.slogan': '"Discover the paths the oracle reveals for you"',
        'services.back': 'Back to Home',
        'services.title': 'Reading Options',
        'services.single.title': 'Single Questions',
        'services.single.text': 'Have a specific question and need a quick, direct answer? This option is for you.',
        'services.single.cta': 'Book Now',
        'services.single.alt': 'Image representing a single question',
        'services.timed.title': 'Timed Reading',
        'services.timed.text': 'Explore different areas of your life without sticking to one theme. Book a timed reading and talk about anything you want.',
        'services.timed.cta': 'Learn More',
        'services.timed.alt': 'Image representing a timed reading',
        'services.personal.title': 'Your Personal Life',
        'services.personal.text': 'An analysis of your personal life. Ideal for a general overview and self-discovery.',
        'services.personal.alt': 'Image representing a personal tarot reading',
        'services.love.title': 'Relationships',
        'services.love.text': 'Focused on love matters, for any romantic relationship status. Understand the dynamics, the challenges and the paths to harmony.',
        'services.love.alt': 'Image representing a love tarot reading',
        'services.decision.title': 'Decision Making',
        'services.decision.text': 'Get clarity and guidance to make important choices with more confidence and peace of mind.',
        'services.decision.alt': 'Image representing a decision-making reading',
        'services.career.title': 'Professional Life',
        'services.career.text': 'Explore career paths, spot opportunities and overcome challenges in your workplace.',
        'services.career.alt': 'Image representing a career reading',
        'services.spiritual.title': 'Spiritual Journey',
        'services.spiritual.text': 'Connect with your past life, understand your mission in this life and receive advice for your spiritual growth.',
        'services.spiritual.alt': 'Image representing a spiritual reading',
        'services.seeOptions': 'See Options',
        'services.help.title': 'Still Have Questions?',
        'services.help.text': 'If you have any questions about the readings or which option is best for you, reach out on WhatsApp and I\'ll help you choose.',
        'services.help.cta': 'Get in Touch',
        'services.help.alt': 'Image representing contact for questions',

        // Modais da galeria
        'gallery.eyebrow': 'Spread Options',
        'gallery.hint': 'Tap the image to enlarge',
        'gallery.close': 'Close',
        'gallery.book': 'Book this Spread',
        'gallery.closeImage': 'Close image',
        'gallery.imageAlt': 'Enlarged view of the spread',

        // Mensagens prontas do WhatsApp
        'wa.book': 'Hi! I\'d like to book a reading!',
        'wa.single': 'Hi! I\'d like to ask a single question!',
        'wa.timed': 'Hi! I\'d like to know more about the timed reading!',
        'wa.question': 'Hi! I have a question about the readings!',
        'wa.spread': 'Hi! I\'d like to book the spread: '
    };

    // Nome de cada tiragem em inglês (a chave é o nome usado na mensagem em português)
    const SPREADS_EN = {
        'Toda sua vida': 'Your Whole Life',
        'Leitura para o mês': 'Reading for the Month',
        'Análise geral': 'General Analysis',
        'Sobre sua semana': 'Your Week',
        'Relações': 'Bonds',
        'Sua sáude': 'Your Health',
        'Família': 'Family',
        'Seu aniversário': 'Your Birthday',
        'Quem é você?': 'Who Are You?',
        'Amor-próprio': 'Self-Love',
        'Sua personalidade': 'Your Personality',
        'Jogo de Perséfone': 'Persephone\'s Spread',
        'Entenda seu pet': 'Understand Your Pet',
        'O que sente por mim?': 'What Do They Feel for Me?',
        'Reconciliação': 'Reconciliation',
        'Sua vida amorosa': 'Your Love Life',
        'Seu relacionamento': 'Your Relationship',
        'Taça do amor': 'Cup of Love',
        'Templo de Afrodite': 'Temple of Aphrodite',
        'Triângulo amoroso': 'Love Triangle',
        'Avalie uma possível relação': 'Assess a Potential Relationship',
        'Almas gemêas 1': 'Soulmates 1',
        'Almas gemêas 2': 'Soulmates 2',
        'Análise da relação': 'Relationship Analysis',
        'Bifurcação': 'Crossroads',
        'Tomada de Decisão - ficar ou partir?': 'Decision Making: Stay or Leave?',
        'Análise de caminhos': 'Path Analysis',
        'Pentagrama': 'Pentagram',
        'Trabalho': 'Work',
        'Alcance seus objetivos': 'Reach Your Goals',
        'Como você é no trabalho': 'How You Are at Work',
        'Financeiro': 'Finances',
        'Superando situação atual': 'Moving Forward',
        'Analisando sua questão': 'Analyzing Your Question',
        'Fale com seu futuro eu': 'Talk to Your Future Self',
        'Sua vida passada': 'Your Past Life',
        'Interpretação de sonhos': 'Dream Interpretation',
        'Sua jornada': 'Your Journey',
        'Seu aprendizado': 'Your Lessons',
        'O que a pessoa tem a dizer': 'What They Have to Say',
        'Encerramento de ciclo': 'Closing a Cycle',
        'Desconfiança': 'Suspicion',
        'Quem é essa pessoa?': 'Who Is This Person?'
    };

    const root = document.documentElement;
    const SPREAD_PREFIX_PT = 'quero agendar a tiragem:';

    function whatsappLink(message) {
        return 'https://api.whatsapp.com/send?phone=' + WHATSAPP_NUMBER + '&text=' + encodeURIComponent(message);
    }

    // Lê o nome da tiragem (em português) a partir da mensagem do link do WhatsApp
    function spreadNameFromLink(href) {
        try {
            const text = new URL(href).searchParams.get('text') || '';
            const index = text.indexOf(SPREAD_PREFIX_PT);
            return index === -1 ? null : text.slice(index + SPREAD_PREFIX_PT.length).trim();
        } catch (error) {
            return null;
        }
    }

    // Guarda o conteúdo original (português) só na primeira vez
    function remember(el, key, value) {
        if (!(key in el.dataset)) el.dataset[key] = value;
        return el.dataset[key];
    }

    function applyText(lang) {
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const original = remember(el, 'i18nPt', el.innerHTML);
            const translated = EN[el.dataset.i18n];
            el.innerHTML = lang === 'en' && translated !== undefined ? translated : original;
        });
    }

    function applyAttributes(lang) {
        document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
            el.dataset.i18nAttr.split(';').forEach((pair) => {
                const [attr, key] = pair.split(':').map((part) => part.trim());
                if (!attr || !key) return;
                const storeKey = 'i18nPt' + attr.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
                const original = remember(el, storeKey, el.getAttribute(attr) || '');
                const translated = EN[key];
                el.setAttribute(attr, lang === 'en' && translated !== undefined ? translated : original);
            });
        });
    }

    function applyWhatsappLinks(lang) {
        document.querySelectorAll('a[data-i18n-wa]').forEach((link) => {
            const original = remember(link, 'i18nPtHref', link.getAttribute('href'));
            const message = EN['wa.' + link.dataset.i18nWa];
            link.setAttribute('href', lang === 'en' && message ? whatsappLink(message) : original);
        });
    }

    // Galeria: botões "Agendar esta Tiragem" e textos alternativos das imagens
    function applyGallery(lang) {
        document.querySelectorAll('.gallery-item').forEach((item) => {
            const button = item.querySelector('.gallery-book-button');
            if (!button) return;

            const originalHref = remember(button, 'i18nPtHref', button.getAttribute('href'));
            const originalLabel = remember(button, 'i18nPt', button.innerHTML);
            const namePt = spreadNameFromLink(originalHref);
            const nameEn = namePt ? SPREADS_EN[namePt] : null;

            if (lang === 'en') {
                if (nameEn) button.setAttribute('href', whatsappLink(EN['wa.spread'] + nameEn));
                button.innerHTML = '<i class="fab fa-whatsapp"></i> ' + EN['gallery.book'];
            } else {
                button.setAttribute('href', originalHref);
                button.innerHTML = originalLabel;
            }

            const images = item.querySelectorAll('img');
            images.forEach((img, i) => {
                const originalAlt = remember(img, 'i18nPtAlt', img.getAttribute('alt') || '');
                if (lang === 'en' && nameEn) {
                    const part = images.length > 1 ? ' (part ' + (i + 1) + ' of ' + images.length + ')' : '';
                    img.setAttribute('alt', 'Spread: ' + nameEn + part);
                } else {
                    img.setAttribute('alt', originalAlt);
                }
            });
        });
    }

    // Troca as imagens do catálogo pela versão em inglês (pasta catalogo-en).
    // Se alguma imagem em inglês não existir, volta para a original em português.
    function applyImages(lang) {
        document.querySelectorAll('img[src*="images/catalogo/"], img[data-i18n-pt-src]').forEach((img) => {
            const original = remember(img, 'i18nPtSrc', img.getAttribute('src'));
            if (lang === 'en') {
                img.onerror = () => {
                    img.onerror = null;
                    img.setAttribute('src', original);
                };
                img.setAttribute('src', original.replace('images/catalogo/', 'images/catalogo-en/'));
            } else {
                img.onerror = null;
                img.setAttribute('src', original);
            }
        });
    }

    function updateSwitch(lang) {
        document.querySelectorAll('[data-lang-option]').forEach((button) => {
            const active = button.dataset.langOption === lang;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
    }

    function setLanguage(lang, save) {
        if (lang !== 'pt' && lang !== 'en') lang = 'pt';
        root.setAttribute('data-lang', lang);
        root.setAttribute('lang', lang === 'en' ? 'en' : 'pt-BR');

        applyText(lang);
        applyAttributes(lang);
        applyWhatsappLinks(lang);
        applyGallery(lang);
        applyImages(lang);
        updateSwitch(lang);

        if (save) {
            try {
                localStorage.setItem(STORAGE_KEY, lang);
            } catch (error) {
                /* navegador sem acesso ao armazenamento: segue sem salvar */
            }
            // Tira o ?lang= do endereço para a escolha salva valer ao recarregar
            try {
                const url = new URL(location.href);
                if (url.searchParams.has('lang')) {
                    url.searchParams.delete('lang');
                    history.replaceState(null, '', url.pathname + url.search + url.hash);
                }
            } catch (error) {
                /* sem suporte: o endereço fica como está */
            }
        }

        root.classList.remove('i18n-pending');
        document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
    }

    // Texto traduzido para outros scripts da página (ex.: menu hambúrguer)
    window.i18n = {
        t(key, fallback) {
            return root.getAttribute('data-lang') === 'en' && EN[key] !== undefined ? EN[key] : fallback;
        },
        get lang() {
            return root.getAttribute('data-lang') || 'pt';
        },
        setLanguage
    };

    // Qualquer clique no seletor alterna o idioma, inclusive no idioma já ativo
    document.querySelectorAll('.lang-switch').forEach((group) => {
        group.addEventListener('click', () => {
            const current = document.documentElement.dataset.lang === 'en' ? 'en' : 'pt';
            setLanguage(current === 'en' ? 'pt' : 'en', true);
        });
    });

    // O idioma inicial já foi decidido pelo script no <head>
    setLanguage(root.getAttribute('data-lang') || 'pt', false);
})();
